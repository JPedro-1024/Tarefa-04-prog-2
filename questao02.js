let lista = [1, 2, 3, 4];

function invertArray(lista) {

    for (let i = 0; i < Math.floor(lista.length / 2); i++) {

        let temp = lista[i];

        lista[i] = lista[lista.length - 1 - i];

        lista[lista.length - 1 - i] = temp;
    }

    return lista;
}

console.log(invertArray(lista));