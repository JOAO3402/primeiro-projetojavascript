function filtraOcorrencias(obj){
    const arrayContagem = Object.keys(obj).filter((chavePalavra) => {
        if(obj[chavePalavra] >= 10){
            return chavePalavra
        }
    })

    return montaSaida(arrayContagem)
}


function montaSaida(arrayPalavrasContadas){
    let textoFinal = 'Palavras que se repetem 10 ou mais vezes: '
    arrayPalavrasContadas.forEach((palavraDez, indice) => {
        textoFinal += `\n${indice + 1} - "${palavraDez}" `
    })
    
    return textoFinal
}

export { filtraOcorrencias };