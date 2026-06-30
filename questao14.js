let alunos = [
    { nome: "Tiago", nota: 8.5 },
    { nome: "Beatriz", nota: 9.0 },
    { nome: "Lucas", nota: 6.5 }
]


function calcularMediaTurma(listaAlunos) {
    let soma = 0;
    listaAlunos.forEach(alunos => {
        soma += alunos.nota
    })

    let media = soma / alunos.length;

    return media.toFixed(1);
}

console.log(calcularMediaTurma(alunos));