let cursos = [];
let usuarios = [];
let disciplinas = [];

const modalCurso = new bootstrap.Modal("#modalCurso");
const modalDisciplina = new bootstrap.Modal("#modalDisciplina");
const modalPeriodo = new bootstrap.Modal("#modalPeriodo");
const modalConfirmacao = new bootstrap.Modal("#modalConfirmacao");

function elemento(id) {
    return document.getElementById(id);
}

async function consultar(requisicao) {
    const { data, error } = await requisicao;

    if (error) {
        throw new Error(error.message);
    }

    return data;
}

function adicionarLinha(tabela, valores) {
    const linha = elemento(tabela).insertRow();

    for (const valor of valores) {
        linha.insertCell().textContent = valor;
    }

    return linha;
}

function botao(texto, classe, acao) {
    const button = document.createElement("button");

    button.textContent = texto;
    button.className = "btn btn-sm me-2 " + classe;
    button.onclick = acao;

    return button;
}

function preencherSelect(id, dados) {
    const select = elemento(id);

    select.innerHTML = '<option value="">Selecione</option>';

    for (const item of dados) {
        const option = document.createElement("option");

        option.value = item.id;
        option.textContent = item.nome;

        select.appendChild(option);
    }
}

function nomeCurso(id) {
    const curso = cursos.find(c => c.id === id);
    return curso ? curso.nome : "-";
}

function nomeUsuario(id) {
    const usuario = usuarios.find(u => u.id === id);
    return usuario ? usuario.nome : "-";
}


// Listar cursos
async function listarCursos() {
    cursos = await consultar(
        banco.from("cursos").select("*").order("nome")
    );

    elemento("listaCursos").innerHTML = "";

    for (const curso of cursos) {
        const linha = adicionarLinha("listaCursos", [
            curso.nome, curso.creditos
        ]);

        const acoes = linha.insertCell();

        acoes.appendChild(botao("Editar", "btn-warning",
            () => abrirCurso(curso)));

        acoes.appendChild(botao("Excluir", "btn-danger",
            () => excluir("cursos", curso.id)));
    }

    preencherSelect("cursoDisciplina", cursos);
    preencherSelect("cursoCurriculo", cursos);
}


// Listar alunos e professores

async function listarUsuarios() {
    usuarios = await consultar(
        banco.from("usuarios").select("*").order("nome")
    );

    elemento("listaAlunos").innerHTML = "";
    elemento("listaProfessores").innerHTML = "";

    for (const usuario of usuarios) {

        let linha;

        if (usuario.perfil === "aluno") {
            linha = adicionarLinha("listaAlunos", [
                usuario.nome,
                usuario.email,
                nomeCurso(usuario.curso_id)
            ]);
        }

        if (usuario.perfil === "professor") {
            linha = adicionarLinha("listaProfessores", [
                usuario.nome,
                usuario.email
            ]);
        }

        if (linha) {
            const acoes = linha.insertCell();

            acoes.appendChild(botao("Editar", "btn-warning",
                () => abrirUsuario(usuario.perfil, usuario)));

            acoes.appendChild(botao("Excluir", "btn-danger",
                () => excluirUsuario(usuario)));
        }
    }

    preencherSelect("professorDisciplina",
        usuarios.filter(u => u.perfil === "professor"));
}


// Abrir formulário de curso
function abrirCurso(curso = null) {
    elemento("formCurso").reset();

    elemento("tituloCurso").textContent =
        curso ? "Editar curso" : "Cadastrar curso";

    elemento("idCurso").value = curso ? curso.id : "";
    elemento("nomeCurso").value = curso ? curso.nome : "";
    elemento("creditosCurso").value = curso ? curso.creditos : "";

    modalCurso.show();
}


// Salvar curso
elemento("formCurso").onsubmit = async function (event) {
    event.preventDefault();

    const id = elemento("idCurso").value;

    const curso = {
        nome: elemento("nomeCurso").value.trim(),
        creditos: Number(elemento("creditosCurso").value)
    };

    try {
        if (id) {
            await consultar(
                banco.from("cursos").update(curso).eq("id", id)
                    .select().single()
            );
        } else {
            await consultar(
                banco.from("cursos").insert(curso)
            );
        }

        modalCurso.hide();
        await carregar();

    } catch (erro) {
        alert(erro.message);
    }
};


// Listar disciplinas
async function listarDisciplinas() {
    disciplinas = await consultar(
        banco.from("disciplinas").select("*").order("nome")
    );

    elemento("listaDisciplinas").innerHTML = "";

    for (const disciplina of disciplinas) {
        const linha = adicionarLinha("listaDisciplinas", [
            disciplina.codigo,
            disciplina.nome,
            nomeCurso(disciplina.curso_id),
            nomeUsuario(disciplina.professor_id),
            disciplina.creditos,
            disciplina.semestre,
            disciplina.ativa ? "Ativa" : "Inativa"
        ]);

        const acoes = linha.insertCell();

        acoes.appendChild(botao("Editar", "btn-warning",
            () => abrirDisciplina(disciplina)));

        acoes.appendChild(botao("Excluir", "btn-danger",
            () => excluir("disciplinas", disciplina.id)));
    }
}


// Abrir formulário de disciplina
function abrirDisciplina(disciplina = null) {
    elemento("formDisciplina").reset();

    elemento("tituloDisciplina").textContent =
        disciplina ? "Editar disciplina" : "Cadastrar disciplina";

    elemento("idDisciplina").value = disciplina ? disciplina.id : "";
    elemento("nomeDisciplina").value = disciplina ? disciplina.nome : "";
    elemento("codigoDisciplina").value = disciplina ? disciplina.codigo : "";
    elemento("creditosDisciplina").value = disciplina ? disciplina.creditos : "";
    elemento("cursoDisciplina").value = disciplina ? disciplina.curso_id : "";
    elemento("professorDisciplina").value = disciplina ? disciplina.professor_id : "";
    elemento("semestreDisciplina").value = disciplina ? disciplina.semestre : "2027/1";

    modalDisciplina.show();
}


// Salvar disciplina
elemento("formDisciplina").onsubmit = async function (event) {
    event.preventDefault();

    const id = elemento("idDisciplina").value;

    const disciplina = {
        nome: elemento("nomeDisciplina").value.trim(),
        codigo: elemento("codigoDisciplina").value.trim(),
        creditos: Number(elemento("creditosDisciplina").value),
        curso_id: Number(elemento("cursoDisciplina").value),
        professor_id: elemento("professorDisciplina").value,
        semestre: elemento("semestreDisciplina").value
    };

    try {
        if (id) {
            await consultar(
                banco.from("disciplinas").update(disciplina).eq("id", id)
                    .select().single()
            );
        } else {
            await consultar(
                banco.from("disciplinas").insert(disciplina)
            );
        }

        modalDisciplina.hide();
        await listarDisciplinas();

    } catch (erro) {
        alert(erro.message);
    }
};


// Excluir curso ou disciplina
function excluir(tabela, id) {
    elemento("mensagemConfirmacao").textContent =
        "Deseja realmente excluir este registro?";

    elemento("btnConfirmar").onclick = async function () {
        try {
            await consultar(
                banco.from(tabela).delete().eq("id", id)
                    .select().single()
            );

            modalConfirmacao.hide();
            await carregar();

        } catch (erro) {
            alert(erro.message);
        }
    };

    modalConfirmacao.show();
}


// Consultar currículo
function consultarCurriculo() {
    const curso = Number(elemento("cursoCurriculo").value);
    const semestre = elemento("semestreCurriculo").value;

    const lista = elemento("listaCurriculo");
    lista.innerHTML = "";

    const resultado = disciplinas.filter(d =>
        d.curso_id === curso &&
        d.semestre === semestre &&
        d.ativa
    );

    for (const disciplina of resultado) {
        const item = document.createElement("li");

        item.className = "list-group-item";
        item.textContent = disciplina.nome + " - " +
            disciplina.creditos + " créditos";

        lista.appendChild(item);
    }

    if (resultado.length === 0) {
        lista.textContent = "Nenhuma disciplina encontrada.";
    }
}


// Listar períodos
async function listarPeriodos() {
    const periodos = await consultar(
        banco.from("periodos_matricula").select("*").order("semestre")
    );

    elemento("listaPeriodos").innerHTML = "";

    for (const periodo of periodos) {
        const hoje = new Date().toLocaleDateString("sv-SE");

        let status = "Aberto";

        if (periodo.encerrado) {
            status = "Encerrado";
        } else if (hoje < periodo.data_inicio) {
            status = "Agendado";
        } else if (hoje > periodo.data_fim) {
            status = "Prazo finalizado";
        }

        const linha = adicionarLinha("listaPeriodos", [
            periodo.semestre,
            periodo.data_inicio,
            periodo.data_fim,
            status
        ]);

        const acoes = linha.insertCell();

        if (!periodo.encerrado) {
            acoes.appendChild(botao("Encerrar", "btn-danger",
                () => encerrarPeriodo(periodo.semestre)));
        }
    }
}


// Cadastrar período
elemento("formPeriodo").onsubmit = async function (event) {
    event.preventDefault();

    const periodo = {
        semestre: elemento("semestrePeriodo").value,
        data_inicio: elemento("dataInicio").value,
        data_fim: elemento("dataFim").value
    };

    try {
        await consultar(
            banco.from("periodos_matricula").insert(periodo)
        );

        modalPeriodo.hide();
        event.target.reset();

        await listarPeriodos();

    } catch (erro) {
        alert(erro.message);
    }
};


// Encerrar período
function encerrarPeriodo(semestre) {
    elemento("mensagemConfirmacao").textContent =
        "Deseja encerrar as matrículas do semestre " + semestre + "?";

    elemento("btnConfirmar").onclick = async function () {
        try {
            await consultar(
                banco.rpc("encerrar_periodo", {
                    periodo: semestre
                })
            );

            modalConfirmacao.hide();

            await listarPeriodos();
            await listarDisciplinas();

        } catch (erro) {
            alert(erro.message);
        }
    };

    modalConfirmacao.show();
}


// Sair
elemento("sair").onclick = async function (event) {
    event.preventDefault();

    await banco.auth.signOut();

    window.location.href = "index.html";
};


// Carregar informações
async function carregar() {
    await listarCursos();
    await listarUsuarios();
    await listarDisciplinas();
    await listarPeriodos();
}


// Inicialização
async function iniciar() {
    try {
        const dados = await consultar(banco.auth.getUser());

        if (!dados.user) {
            window.location.href = "index.html";
            return;
        }

        const usuario = await consultar(
            banco.from("usuarios").select("*")
                .eq("id", dados.user.id).single()
        );

        if (usuario.perfil !== "secretaria") {
            window.location.href = "index.html";
            return;
        }

        await carregar();

    } catch (erro) {
        alert(erro.message);
        window.location.href = "index.html";
    }
}
const modalUsuario = new bootstrap.Modal("#modalUsuario");

// Abrir formulário de usuário
function abrirUsuario(perfil, usuario = null) {
    elemento("formUsuario").reset();

    elemento("tituloUsuario").textContent =
        (usuario ? "Editar " : "Cadastrar ") + perfil;

    elemento("idUsuario").value = usuario ? usuario.id : "";
    elemento("perfilUsuario").value = perfil;

    elemento("nomeUsuario").value = usuario ? usuario.nome : "";
    elemento("emailUsuario").value = usuario ? usuario.email : "";

    elemento("emailUsuario").readOnly = usuario !== null;

    elemento("campoSenha").hidden = usuario !== null;
    elemento("senhaUsuario").required = usuario === null;

    elemento("campoCurso").hidden = perfil !== "aluno";
    elemento("cursoUsuario").required = perfil === "aluno";

    preencherSelect("cursoUsuario", cursos);

    if (usuario && perfil === "aluno") {
        elemento("cursoUsuario").value = usuario.curso_id;
    }

    modalUsuario.show();
}


// Executar função do Supabase
async function gerenciarUsuario(dados) {
    const { data, error } = await banco.functions.invoke(
        "gerenciar-usuarios", {
            body: dados
        }
    );

    if (error) {
        let mensagem = error.message;

        if (error.context instanceof Response) {
            try {
                const resposta = await error.context.json();
                mensagem = resposta.erro || mensagem;
            } catch {
                // Manter mensagem original
            }
        }

        throw new Error(mensagem);
    }

    if (data.erro) {
        throw new Error(data.erro);
    }

    return data;
}


// Cadastrar ou editar usuário
elemento("formUsuario").onsubmit = async function (event) {
    event.preventDefault();

    const id = elemento("idUsuario").value;
    const perfil = elemento("perfilUsuario").value;

    const dados = {
        acao: id ? "editar" : "cadastrar",
        id: id,
        perfil: perfil,
        nome: elemento("nomeUsuario").value.trim(),
        email: elemento("emailUsuario").value.trim(),
        senha: elemento("senhaUsuario").value,
        curso_id: perfil === "aluno"
            ? Number(elemento("cursoUsuario").value)
            : null
    };

    try {
        const resultado = await gerenciarUsuario(dados);

        modalUsuario.hide();
        elemento("formUsuario").reset();

        alert(resultado.mensagem);

        await carregar();

    } catch (erro) {
        alert(erro.message);
    }
};


// Excluir usuário
function excluirUsuario(usuario) {
    elemento("mensagemConfirmacao").textContent =
        "Deseja realmente excluir " + usuario.nome + "?";

    elemento("btnConfirmar").onclick = async function () {
        try {
            const resultado = await gerenciarUsuario({
                acao: "excluir",
                id: usuario.id
            });

            modalConfirmacao.hide();

            alert(resultado.mensagem);

            await carregar();

        } catch (erro) {
            alert(erro.message);
        }
    };

    modalConfirmacao.show();
}
iniciar();