function calcularPrecoFinal(valorProduto, porcentagemDesconto) {
    desconto = valorProduto * (porcentagemDesconto / 100);
    return valorProduto - desconto;
}

console.log(calcularPrecoFinal(150, 20));