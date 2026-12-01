
alert("Código novo carregado");
document.getElementById("formLogin").addEventListener("submit", async function (event) {
    event.preventDefault();

    const email = document.getElementById("email").value;
    const senha = document.getElementById("senha").value;

    // Autenticação
    const { data, error } = await banco.auth.signInWithPassword({
        email: email,
        password: senha
    });

    if (error) {
        console.error(error);
        alert("Erro na autenticação: " + error.message);
        return;
    }

    console.log("Autenticação realizada:", data.user.id);

    // Consulta do perfil
    const { data: usuario, error: erroPerfil } = await banco
        .from("usuarios")
        .select("*")
        .eq("id", data.user.id)
        .single();

    if (erroPerfil) {
        console.error(erroPerfil);
        alert("Erro no perfil: " + erroPerfil.message);
        await banco.auth.signOut();
        return;
    }

    console.log("Perfil encontrado:", usuario);

    // Redirecionamento
    if (usuario.perfil === "aluno") {
        window.location.href = "aluno.html";
    } else if (usuario.perfil === "professor") {
        window.location.href = "professor.html";
    } else if (usuario.perfil === "secretaria") {
        window.location.href = "secretaria.html";
    } else {
        alert("Perfil inválido: " + usuario.perfil);
    }
});
