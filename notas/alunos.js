function calcularMedia(listanotas){
    let soma=0
    for (let i=0;i<listanotas.length;i++){
        soma+=listanotas[i]
    }
    media= soma/listanotas.length
    return media

}

function verificarSituacao(alunos){
    if (calcularMedia(alunos.notas)<5){
        return "Reprovado"
    }
    else if(calcularMedia(alunos.notas)>=5 && calcularMedia(alunos.notas)<7){
        return "Recuperação"
        
    }
    else if(calcularMedia(alunos.notas)>=7){
        return "Aprovado"
         
    }
}


module.exports=verificarSituacao
