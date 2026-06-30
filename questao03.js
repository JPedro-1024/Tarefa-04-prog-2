function filtrarPares(array) {
    let pares = [];
    for (let i = 0; i < array.length; i++) {
        if (array[i] % 2 === 0) {
            pares.push(array[i]);
        }

    }
    return pares;
}

lista = [2, 3, 7, 8, 10, 12, 13, 14];
console.log(filtrarPares(lista));