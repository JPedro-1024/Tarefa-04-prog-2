let usuarios = [
    { id: 1, nome: 'Wellington', ativo: true },
    { id: 2, nome: 'Ana', ativo: true },
    { id: 3, nome: 'Carlos', ativo: false }
];

usuarios.forEach(function (usuario) {
    if (usuario.ativo) {
        console.log(`Usuário Ativo: ${usuario.nome} (ID: ${usuario.id})`);
    }
    else { console.log(`Usuário ${usuario.nome} está inativo.`) }
})

