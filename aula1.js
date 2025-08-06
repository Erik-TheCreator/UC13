// var pessoa={
//     nome:"carlos",
//     idade:18,
//     salario:10000,
//     endereco:{
//         rua:"Carlos Silva",
//         numero:"23",
//         cep:"08666-123",
//         bairro:"Silva Rocha",
//         estado:"SP"
//     }
// }

// if (pessoa.salario*0.30>2300 && pessoa.idade>=18)
//     console.log("voce pode comprar um carro")
// else console.log("voce não pode comprar um carro")


var pessoa={
    nome:"Carlos",
    nascimento:2000,
    estadoCivil:"Casado",
    calcularIdade:function (){
        return 2025-this.nascimento
    }
}


console.log(pessoa.calcularIdade())
