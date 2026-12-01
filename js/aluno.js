let aluno;
let disciplinas = [];
let matriculas = [];
let periodos = [];

const modalMatricula = new bootstrap.Modal("#modalMatricula");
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
    button.className = "btn btn-sm " + classe;
    button.onclick = acao;

    return button;
}

// Verificar período de matrícula
function periodoAberto() {
    const periodo = periodos.find(
        p => p.semestre === elemento("semestre").value
    );

    const hoje = new Date().toLocaleDateString("sv-SE");

    return periodo && !periodo.encerrado &&
        hoje >= periodo.data_inicio &&
        hoje <= periodo.data_fim;
}

// Carregar informações
async function carregar() {
    disciplinas = await consultar(
        banco.rpc("consultar_disciplinas")
    );

    disciplinas = disciplinas.filter(
        d => d.curso_id === aluno.curso_id
    );

    matriculas = await consultar(
        banco.from("matriculas").select("*")
            .eq("aluno_id", aluno.id)
    );

    periodos = await consultar(
        banco.from("periodos_matricula").select("*")
            .order("semestre", { ascending: false })
    );

    const select = elemento("semestre");
    const anterior = select.value;

    select.innerHTML = "";

    for (const periodo of periodos) {
        const option = document.createElement("option");

        option.value = periodo.semestre;
        option.textContent = periodo.semestre;

        select.appendChild(option);
    }

    if (periodos.some(p => p.semestre === anterior)) {
        select.value = anterior;
    }

    listar();
}

// Exibir disciplinas e matrículas
function listar() {
    const semestre = elemento("semestre").value;
    const aberto = periodoAberto();

    const ofertas = disciplinas.filter(
        d => d.semestre === semestre
    );

    const inscricoes = matriculas.filter(
        m => ofertas.some(d => d.id === m.disciplina_id)
    );

    const validas = inscricoes.filter(
        m => m.status !== "cancelada"
    );

    elemento("situacaoPeriodo").textContent = aberto
        ? "Período de matrículas aberto"
        : "Período de matrículas fechado";

    elemento("totalObrigatorias").textContent =
        validas.filter(m => m.tipo === "obrigatoria").length + "/4";

    elemento("totalOptativas").textContent =
        validas.filter(m => m.tipo === "optativa").length + "/2";

    elemento("listaDisciplinas").innerHTML = "";
    elemento("listaMatriculas").innerHTML = "";

    for (const disciplina of ofertas) {
        if (!disciplina.ativa) continue;

        const linha = adicionarLinha("listaDisciplinas", [
            disciplina.nome,
            disciplina.professor || "-",
            disciplina.creditos,
            60 - disciplina.inscritos
        ]);

        const inscrito = validas.some(
            m => m.disciplina_id === disciplina.id
        );

        const acao = linha.insertCell();

        if (aberto && !inscrito && disciplina.inscritos < 60) {
            acao.appendChild(botao("Matricular", "btn-matrix",
                () => abrirMatricula(disciplina)));
        } else {
            acao.textContent = inscrito ? "Matriculado" : "Indisponível";
        }
    }

    for (const matricula of inscricoes) {
        const disciplina = ofertas.find(
            d => d.id === matricula.disciplina_id
        );

        const linha = adicionarLinha("listaMatriculas", [
            disciplina.nome,
            matricula.tipo === "obrigatoria" ? "Primeira opção" : "Alternativa",
            matricula.status
        ]);

        const acao = linha.insertCell();

        if (aberto && matricula.status !== "cancelada") {
            acao.appendChild(botao("Cancelar", "btn-danger",
                () => cancelarMatricula(matricula.id)));
        }
    }

    elemento("btnConfirmar").disabled =
        !aberto || !validas.some(m => m.status === "pendente");
}

elemento("semestre").onchange = listar;

// Abrir formulário
function abrirMatricula(disciplina) {
    elemento("formMatricula").reset();
    elemento("idDisciplina").value = disciplina.id;
    elemento("nomeDisciplina").value = disciplina.nome;

    modalMatricula.show();
}

// Realizar matrícula
elemento("formMatricula").onsubmit = async function (event) {
    event.preventDefault();

    try {
        await consultar(banco.rpc("realizar_matricula", {
            disciplina: Number(elemento("idDisciplina").value),
            escolha: elemento("tipoMatricula").value
        }));

        modalMatricula.hide();
        await carregar();

    } catch (erro) {
        alert(erro.message);
    }
};

// Cancelar matrícula
function cancelarMatricula(id) {
    elemento("mensagemConfirmacao").textContent =
        "Deseja cancelar esta matrícula?";

    elemento("confirmarAcao").onclick = async function () {
        try {
            await consultar(banco.rpc("cancelar_matricula", {
                matricula: id
            }));

            modalConfirmacao.hide();
            await carregar();

        } catch (erro) {
            alert(erro.message);
        }
    };

    modalConfirmacao.show();
}

// Confirmar matrículas
elemento("btnConfirmar").onclick = function () {
    elemento("mensagemConfirmacao").textContent =
        "Deseja confirmar suas matrículas?";

    elemento("confirmarAcao").onclick = async function () {
        try {
            const mensagem = await consultar(
                banco.rpc("confirmar_matricula", {
                    periodo: elemento("semestre").value
                })
            );

            modalConfirmacao.hide();
            alert(mensagem);

            await carregar();

        } catch (erro) {
            alert(erro.message);
        }
    };

    modalConfirmacao.show();
};

// Sair
elemento("sair").onclick = async function (event) {
    event.preventDefault();

    await banco.auth.signOut();
    window.location.href = "index.html";
};

// Inicialização
async function iniciar() {
    try {
        const dados = await consultar(banco.auth.getUser());

        aluno = await consultar(
            banco.from("usuarios").select("*")
                .eq("id", dados.user.id).single()
        );

        if (aluno.perfil !== "aluno") {
            window.location.href = "index.html";
            return;
        }

        elemento("saudacao").textContent = "Olá, " + aluno.nome + "!";

        await carregar();

    } catch (erro) {
        alert(erro.message);
        window.location.href = "index.html";
    }
}

iniciar();