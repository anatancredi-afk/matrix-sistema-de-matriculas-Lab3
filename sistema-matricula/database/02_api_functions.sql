-- Consultar disciplinas
create function public.consultar_disciplinas()
returns table (
    id integer,
    codigo text,
    nome text,
    creditos integer,
    professor text,
    curso_id integer,
    semestre text,
    ativa boolean,
    inscritos bigint
)
language sql security definer
set search_path = public
as $$
    select d.id, d.codigo, d.nome, d.creditos,
           u.nome, d.curso_id, d.semestre,
           d.ativa, count(m.id)
    from public.disciplinas d
    left join public.usuarios u on u.id = d.professor_id
    left join public.matriculas m
        on m.disciplina_id = d.id
        and m.status <> 'cancelada'
    where auth.uid() is not null
    group by d.id, u.nome
    order by d.nome;
$$;

-- Realizar matrícula
create function public.realizar_matricula(
    disciplina integer,
    escolha public.tipo_matricula
)
returns void
language plpgsql security definer
set search_path = public
as $$
begin
    if public.perfil_atual() is distinct from 'aluno' then
        raise exception 'Acesso negado';
    end if;

    insert into public.matriculas (
        aluno_id, disciplina_id, tipo
    )
    values (auth.uid(), disciplina, escolha);
end;
$$;

-- Cancelar matrícula
create function public.cancelar_matricula(matricula integer)
returns void
language plpgsql security definer
set search_path = public
as $$
begin
    if public.perfil_atual() is distinct from 'aluno' then
        raise exception 'Acesso negado';
    end if;

    perform 1 from public.periodos_matricula p
    join public.disciplinas d on d.semestre = p.semestre
    join public.matriculas m on m.disciplina_id = d.id
    where m.id = matricula
    and m.aluno_id = auth.uid()
    and not p.encerrado
    and current_date between p.data_inicio and p.data_fim
    for update of p;

    if not found then
        raise exception 'Cancelamento indisponivel';
    end if;

    delete from public.matriculas
    where id = matricula
    and aluno_id = auth.uid();
end;
$$;

-- Confirmar matrícula
create function public.confirmar_matricula(periodo text)
returns text
language plpgsql security definer
set search_path = public
as $$
begin
    if public.perfil_atual() is distinct from 'aluno' then
        raise exception 'Acesso negado';
    end if;

    perform 1 from public.periodos_matricula
    where semestre = periodo
    and not encerrado
    and current_date between data_inicio and data_fim
    for update;

    if not found then
        raise exception 'Periodo de matriculas fechado';
    end if;

    update public.matriculas m
    set status = 'confirmada'
    from public.disciplinas d
    where m.disciplina_id = d.id
    and m.aluno_id = auth.uid()
    and d.semestre = periodo
    and m.status = 'pendente';

    if not found then
        raise exception 'Nenhuma matricula pendente';
    end if;

    return 'Matricula confirmada. Cobranca simulada.';
end;
$$;

-- Encerrar período
create function public.encerrar_periodo(periodo text)
returns void
language plpgsql security definer
set search_path = public
as $$
begin
    if public.perfil_atual() is distinct from 'secretaria' then
        raise exception 'Acesso negado';
    end if;

    update public.periodos_matricula
    set encerrado = true
    where semestre = periodo
    and not encerrado;

    if not found then
        raise exception 'Periodo aberto nao encontrado';
    end if;

    update public.disciplinas d
    set ativa = false
    where d.semestre = periodo
    and (
        select count(*) from public.matriculas m
        where m.disciplina_id = d.id
        and m.status = 'confirmada'
    ) < 3;

    update public.matriculas m
    set status = 'cancelada'
    from public.disciplinas d
    where m.disciplina_id = d.id
    and d.semestre = periodo
    and (not d.ativa or m.status = 'pendente');
end;
$$;

-- Permissões
grant execute on function public.consultar_disciplinas()
to authenticated;

grant execute on function
public.realizar_matricula(integer, public.tipo_matricula)
to authenticated;

grant execute on function public.cancelar_matricula(integer)
to authenticated;

grant execute on function public.confirmar_matricula(text)
to authenticated;

grant execute on function public.encerrar_periodo(text)
to authenticated;