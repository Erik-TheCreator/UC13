const situacao=require("../alunos")
function mensagem(aluno){

        return console.log(`${aluno.nome} foi ${situacao(aluno)}`)


}

module.exports=mensagem