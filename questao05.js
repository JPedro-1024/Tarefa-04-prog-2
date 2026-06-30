
function extrairDominio(email) {
    let posicaoArroba = email.indexOf("@");

    if (posicaoArroba === -1) return "E-mail inválido"

    let dominio = email.slice(posicaoArroba + 1);

    return dominio
}

const entradaEmail = "aluno.estudioso@universidade.edu.br"
console.log("Email: ", entradaEmail);
console.log("Domínio:", extrairDominio(entradaEmail));