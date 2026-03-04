import fs from 'fs';
import path from 'path';
import { arrayLetra } from './trataTexto.js';
import { filtraOcorrencias } from './helper.js';
import { Command } from 'commander'

const program = new Command()

program
    .version('0.0.1')
    .option('-a, --arquivo <string>', 'caminho do texto a ser processado')
    .option('-d, --destino <string>', 'caminho da pasta onde salvar o arquivo de resultados')
    .action((options) => {
        const { arquivo , destino } = options
        if(!arquivo || !destino){
            console.error('Erro: favor inserir caminho de origem e destino')
            return
        }
        
        const caminhoArquivo = path.resolve(arquivo)
        const caminhoDestino = path.resolve(destino)

        try{
            processaArquivo(caminhoArquivo, caminhoDestino)
            console.log('texto processado com sucesso')
        } catch(erro){
            console.log('Ocorreu um erro no processamento: ', erro)
        }
    })
program.parse()

function processaArquivo(arquivo, destino){
    fs.readFile(arquivo, 'utf-8', (erro, texto) => {
        try{
            if(erro){
                throw erro
            }
            const letraObj = arrayLetra(texto)
            const textoFinal = filtraOcorrencias(letraObj)

            salvaArquivo(textoFinal, destino)
        
        } catch(erro){
            console.log(erro.message)
        }
    })
}

async function salvaArquivo(textoFinal, endereco){
    const destino = `${endereco}/resultado.txt`
    try{
        await fs.promises.writeFile(destino, textoFinal)
        console.log('Arquivo criado!')
    } catch(erro){
        throw erro
    }
}

console.log('1')
console.log('2')
console.log('3')
console.log('4')
console.log('5')
console.log('6')
console.log('7')
console.log('8')