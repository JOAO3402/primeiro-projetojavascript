export function arrayLetra(texto){
    const arrayPronto = texto.toLowerCase()
    .split(/[\s,'\n]+/)
    .filter((palavra) => {
        return palavra !== ''
    })

    return verificaPalavrasDuplicadas(arrayPronto)
}

function verificaPalavrasDuplicadas(arr){
    const objResult = {}
    arr.forEach((palavra) => {
        if(objResult[palavra] === undefined){
            objResult[palavra] = 0
        }
        objResult[palavra] = objResult[palavra] + 1
    })

    return objResult
}