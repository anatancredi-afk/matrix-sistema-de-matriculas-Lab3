let professor;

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

// Listar disciplinas
async function listarDisciplinas() {
    const disciplinas = await consultar(
        banco.from("disciplinas").select("*")
            .eq("professor_id", professor.id)
            .order("nome")
    );

    const matriculas = await consultar(
        banco.from("matriculas").select("*")
            .eq("status", "confirmada")
    );

    elemento("listaDisciplinas").innerHTML = "";

    for (const disciplina of disciplinas) {
        const total = matriculas.filter(
            m => m.disciplina_id === disciplina.id
        ).length;

        const linha = adicionarLinha("listaDisciplinas", [
            disciplina.nome,
            disciplina.semestre,
            disciplina.creditos,
            total,
            disciplina.ativa ? "Ativa" : "Inativa"
        ]);

        const button = document.createElement("button");

        button.textContent = "Ver alunos";
        button.className = "btn btn-matrix btn-sm";
        button.onclick = () => listarAlunos(disciplina);

        linha.insertCell().appendChild(button);
    }
}

// Listar alunos da disciplina
async function listarAlunos(disciplina) {
    try {
        const matriculas = await consultar(
            banco.from("matriculas")
                .select("tipo, usuarios(nome, email)")
                .eq("disciplina_id", disciplina.id)
                .eq("status", "confirmada")
        );

        elemento("disciplinaSelecionada").textContent =
            disciplina.nome;

        elemento("listaAlunos").innerHTML = "";

        for (const matricula of matriculas) {
            adicionarLinha("listaAlunos", [
                matricula.usuarios.nome,
                matricula.usuarios.email,
                matricula.tipo === "obrigatoria"
                    ? "Primeira opção" : "Alternativa"
            ]);
        }

        if (matriculas.length === 0) {
            const linha = elemento("listaAlunos").insertRow();
            const celula = linha.insertCell();

            celula.colSpan = 3;
            celula.textContent = "Nenhum aluno matriculado.";
        }

    } catch (erro) {
        alert(erro.message);
    }
}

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

        professor = await consultar(
            banco.from("usuarios").select("*")
                .eq("id", dados.user.id).single()
        );

        if (professor.perfil !== "professor") {
            window.location.href = "index.html";
            return;
        }

        elemento("saudacao").textContent =
            "Olá, " + professor.nome + "!";

        await listarDisciplinas();

    } catch (erro) {
        alert(erro.message);
        window.location.href = "index.html";
    }
}

iniciar();