class carro {
  constructor(marca,modelo,ano){
    this.marca = marca;
    this.modelo = modelo;
    this.ano = ano;
  }
}
const batmovel = new carro("WayneTech","classico","1939");
const megatron = new carro("Cybertron","armado","1984");
function ID(car){
  console.log(`Este carro é um ${car.marca} ${car.modelo} ano ${car.ano}.`);
}
ID(batmovel);
ID(megatron);