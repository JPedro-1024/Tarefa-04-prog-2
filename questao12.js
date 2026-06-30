const produto = {
  nome: "Mario Kart",
  preço: 429,
  em_estoque: 3,
  calcularTotalEstoque(quantidadeDesejada) {
    if (quantidadeDesejada<=this.em_estoque){
    console.log(`O valor para ${quantidadeDesejada} unidades de ${this.nome} é ${quantidadeDesejada * this.preço}`);}
    else console.log("Estoque insuficiente")
  }
};
produto.calcularTotalEstoque(2)