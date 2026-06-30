function verificarAcesso(senhaDigitada, senhaCadastrada) {
    let uno = senhaDigitada.trim().toUpperCase();
    let dos = senhaCadastrada.trim().toUpperCase();
    if (uno === dos) { return true } else { return false }
}

console.log(verificarAcesso("SENHA", "sEnHa"));

