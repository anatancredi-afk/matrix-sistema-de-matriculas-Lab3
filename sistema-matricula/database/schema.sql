-- Tipos
create type public.perfil_usuario as enum (
    'aluno', 'professor', 'secretaria'
);

create type public.tipo_matricula as enum (
    'obrigatoria', 'optativa'
);

create type public.status_matricula as enum (
    'pendente', 'confirmada', 'cancelada'
);

-- Cursos
create table public.cursos (
    id serial primary key,
    nome text not null,
    creditos integer not null check (creditos > 0)
);

-- Usuários
create table public.usuarios (
    id uuid primary key references auth.users(id) on delete cascade,
    nome text not null,
    email text unique not null,
    perfil public.perfil_usuario not null default 'aluno',
    curso_id integer references public.cursos(id)
);

-- Disciplinas
create table public.disciplinas (
    id serial primary key,
    codigo text unique not null,
    nome text not null,
    creditos integer not null check (creditos > 0),
    curso_id integer not null references public.cursos(id),
    professor_id uuid references public.usuarios(id),
    semestre text not null default '2027/1',
    ativa boolean not null default true
);

-- Períodos de matrícula
create table public.periodos_matricula (
    id serial primary key,
    semestre text unique not null,
    data_inicio date not null,
    data_fim date not null,
    encerrado boolean not null default false,
    check (data_fim > data_inicio)
);

-- Matrículas
create table public.matriculas (
    id serial primary key,
    aluno_id uuid not null references public.usuarios(id),
    disciplina_id integer not null references public.disciplinas(id),
    tipo public.tipo_matricula not null,
    status public.status_matricula not null default 'pendente',
    data timestamptz not null default now(),
    unique (aluno_id, disciplina_id)
);

-- Perfil do usuário autenticado
create function public.perfil_atual()
returns public.perfil_usuario
language sql security definer
set search_path = public
as $$
    select perfil from public.usuarios
    where id = auth.uid();
$$;

-- Segurança
alter table public.usuarios enable row level security;
alter table public.cursos enable row level security;
alter table public.disciplinas enable row level security;
alter table public.periodos_matricula enable row level security;
alter table public.matriculas enable row level security;

-- Políticas
create policy "Consultar usuarios"
on public.usuarios for select to authenticated
using (
    id = auth.uid()
    or public.perfil_atual() = 'secretaria'
    or perfil = 'professor'
    or exists (
        select 1 from public.matriculas m
        join public.disciplinas d on d.id = m.disciplina_id
        where m.aluno_id = usuarios.id
        and d.professor_id = auth.uid()
    )
);

create policy "Consultar cursos"
on public.cursos for select to authenticated
using (true);

create policy "Gerenciar cursos"
on public.cursos for all to authenticated
using (public.perfil_atual() = 'secretaria');

create policy "Consultar disciplinas"
on public.disciplinas for select to authenticated
using (true);

create policy "Gerenciar disciplinas"
on public.disciplinas for all to authenticated
using (public.perfil_atual() = 'secretaria');

create policy "Consultar periodos"
on public.periodos_matricula for select to authenticated
using (true);

create policy "Gerenciar periodos"
on public.periodos_matricula for all to authenticated
using (public.perfil_atual() = 'secretaria');

create policy "Consultar matriculas"
on public.matriculas for select to authenticated
using (
    aluno_id = auth.uid()
    or public.perfil_atual() = 'secretaria'
    or exists (
        select 1 from public.disciplinas d
        where d.id = matriculas.disciplina_id
        and d.professor_id = auth.uid()
    )
);

-- Validar matrícula
create function public.validar_matricula()
returns trigger
language plpgsql security definer
set search_path = public
as $$
declare
    periodo text;
    total integer;
    vagas integer;
begin
    select semestre into periodo
    from public.disciplinas
    where id = new.disciplina_id;

    perform 1 from public.periodos_matricula
    where semestre = periodo
    and not encerrado
    and current_date between data_inicio and data_fim
    for update;

    if not found then
        raise exception 'Periodo de matriculas fechado';
    end if;

    if not exists (
        select 1 from public.disciplinas d
        join public.usuarios u on u.curso_id = d.curso_id
        where d.id = new.disciplina_id
        and u.id = new.aluno_id
        and u.perfil = 'aluno'
        and d.ativa
    ) then
        raise exception 'Disciplina indisponivel';
    end if;

    select count(*) into vagas
    from public.matriculas
    where disciplina_id = new.disciplina_id
    and status <> 'cancelada';

    if vagas >= 60 then
        raise exception 'Disciplina sem vagas';
    end if;

    select count(*) into total
    from public.matriculas m
    join public.disciplinas d on d.id = m.disciplina_id
    where m.aluno_id = new.aluno_id
    and m.tipo = new.tipo
    and d.semestre = periodo
    and m.status <> 'cancelada';

    if (new.tipo = 'obrigatoria' and total >= 4)
    or (new.tipo = 'optativa' and total >= 2) then
        raise exception 'Limite de disciplinas atingido';
    end if;

    return new;
end;
$$;

create trigger regras_matricula
before insert on public.matriculas
for each row execute function public.validar_matricula();

-- Permissões
grant usage on schema public to authenticated;

grant select on public.usuarios, public.matriculas
to authenticated;

grant select, insert, update, delete
on public.cursos, public.disciplinas, public.periodos_matricula
to authenticated;

grant usage, select
on all sequences in schema public to authenticated;