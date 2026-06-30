function contarDivisores1(n) {
    let total = 0;
    for (let i = 0; i <= n; i++) {
        if (n % i === 0) {
            total++
        }
    }
    return total;
}




function contarDivisores2(n) {
    let total = 0;
    for (let i = 0; i <= Math.round(Math.sqrt(n)); i++) {
        if (n % (i) == 0) {

            if (i == n / i) {
                //quadrado perfeito
                total += 1
            }
            else {
                total += 2
            }
        }
    }
    return total;
}

console.log(contarDivisores2(64));

const numero = 999999999
console.time("Mal Otimizado");
console.log(contarDivisores1(numero));
console.timeEnd("Mal Otimizado")

console.time("Otimizado");
console.log(contarDivisores2(numero));
console.timeEnd("Otimizado")