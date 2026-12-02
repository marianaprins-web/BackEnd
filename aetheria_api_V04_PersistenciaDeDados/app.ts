// IMPORTAÇÕES 
import express from 'express' // azul: oq eu quero importar,  bege: de onde vou impotar

import db from './db.ts'
import { json } from 'node:stream/consumers'

 
// Igualar os valores de express, tudo que o express tem vai estar na variavel para ser usada -  Azul de cima = amarelo
const app = express() 

// Comunicação entre um aplicação diferentes 
app.use(express.json()) // .json: linguagem a ser entendida

//--------------------------------------------------------------------------------------------------------------------------------------------

// Rotas - Baseado em requisições e respostas
app.get('/', (req, res) =>{
    res.json({mensagem: "Aetheria API Online!"})
}) // get traz informação

app.get('/jogadores', async (req, res) =>{
   try {
        const [linhas] = await db.query('SELECT id, nick, classe, level FROM jogadores') // Cria um query para se enviar o banco de dados

        res.status(200).json(linhas)

   } catch (erro) {
        console.error("Erro no GET /jogadores:", erro)
        res.status(500).json({erro:'Erro ao consultar jogadores no banco de dados'})//Erro interno
   }
})

app.get('/jogadores/:id', async(req, res) => {
   try {
        const idBusca = Number(req.params.id)

        const [linhas] = await db.query('SELECT id, nick, classe, level FROM jogadores WHERE id = ?', [idBusca])

        const resultado = linhas as any[]

        if(resultado.length === 0){
            return res.status(404).json({erro:"Jogador não encontrado no banco de dados"})
        }

        res.status(200).json(resultado[0])

   } catch (erro) {
        console.error("Erro no GET /id:", erro)
        res.status(500).json({erro:'Erro interno no servidor'})
   }
}) 

app.post('/jogadores', async(req, res) =>{
    try {
        const {nick, classe, level} = req.body

        if(!nick || !classe || level === undefined){
            return res.status(400).json({erro:"Informe o nick, classe e level obrigatóriamente."})
        }

        const[resultado] = await db.query('INSERT INTO jogadores(nick, classe, level) VALUES (?,?,?)', [nick, classe, level])
        
        const info = resultado as any

        res.status(201).send("Jogador cadastrado com sucesso") // send tem a função do json de mandar a mensagem
    } catch (erro) {
          console.error("Erro no POST /jogadores", erro)
        res.status(500).json({erro:'Erro interno no servidor'})
    }
})

app.put('/jogadores/:id',  async(req, res) =>{
    try {
        const idBusca = Number(req.params.id)
        const {nick, classe, level} = req.body // req.body cria cada constante (nick, classe, level). É mesma coisa que const nick = body.nick ...

        if (!nick || !classe || level === undefined)
            return res.status(400).json({erro:"Nick, classe ou level não informado"})

        const [resultados] = await db.query('UPDATE jogadores SET nick =  ?, classe = ?, level = ? WHERE id=?', [nick, classe,  Number(level), idBusca]) // [array]

        const info = resultados as any // as any: Independente do valor e do tipo, consuma 

        if (info.affectionRows === 0){
            return res.status(404).json({erro:"Jogador não encontrado"})
        } //affectionRows: Retorno de quantas linhas foram afetadas

        res.status(200).json({
            mensagem:"Jogador totalmente atualizado via PUT!",
            jogador:{id: idBusca, nick, classe, level:Number(level)}
        })

    } catch (erro) {
        console.error('Erro no PUT /jogadores/:id', erro)
        res.status(500).json({erro:"Erro ao atualizar jogador."})
    }
})

app.patch('/jogadores/:id', async(req, res) =>{
    try {
        const idBusca = Number(req.params.id)
        const {classe, level} = req.body

        if(!classe && level === undefined){
            return res.status(400).json({erro:"Envie pelo menos 'classe' ou 'level'."})
        }

        let resultado

        if(classe && level != undefined){
            [resultado] = await db.query('UDPDATE jogadores SET classe =?, level = ? WHERE id = ?', [classe, Number(level), idBusca])
        } else if (classe){
            [resultado] = await db.query('UPDATE jogadores SET classe = ? WHERE id =?', [classe, idBusca])
        } else {
            [resultado] = await db.query('UPDATE jogadores SER level = ? WHERE id = ?', [Number(level), idBusca])
        }

        const info = resultado as any
        if (info.affectionRows === 0){
            return res.status(404).json({erro:"Jogador não encontrado"})
        } //affectionRows: Retorno de quantas linhas foram afetadas

        res.status(200).json({mensagem:"Jogador atualizado"})
    } catch (erro) {
        console.error('Erro no PACTH /jogadores/:id', erro)
        res.status(500).json({erro:"Erro ao atualizar jogador."})
    }
})

app.delete('/jogadores/:id', async(req, res) => {
    try {
        const idBusca = Number(req.params.id)

        const [resultado] = await db.query('DELETE FROM jogadores WHERE id = ?', [idBusca])

        const info = resultado as any
        if (info.affectionRows === 0){
            return res.status(204).json({erro:"Jogador não encontrado"})
        } //affectionRows: Retorno de quantas linhas foram afetadas

        res.status(204).json({mensagem:"Jogador apagado."})

    } catch (erro) {
        console.error('Erro no DELETE /jogadores/:id', erro)
        res.status(500).json({erro:"Erro ao apagar jogador."})
    }

   
})
// EXERCÍCIO: Criação da parte de guildas________________________

// // Quando pesquisa guilda, aparecerá a lista
// app.get('/guilda', (req, res) =>{
//     res.json(guildas)
// })

// // Buscar guilda pelo id
// app.get('/guilda/:id', (req, res) => {
//     const idBuscado = Number(req.params.id)

//     const guilda = guildas.find( j => j.id_guilda === idBuscado)

//     if(!guilda){
//         return res.status(404).json({erro:"Guilda não encnontrado"}) 
//     }

//     res.status(200).json(guilda)
// })

// // Nova guilda
// app.post('/guilda', (req, res) =>{
//     const {nome, cidade} = req.body

//     const novaGuilda = {
//         id_guilda: guildas.length + 1,
//         nome,
//         cidade
//     }

//     guildas.push(novaGuilda)

//     res.status(201).json(guildas) 
// })

// // Atualizando uma informação
// app.put('/guilda/:id', (req, res) =>{
//     const idBuscado = Number(req.params.id)

//     const {nome, cidade} = req.body

//     if(!nome || !cidade){
//         return res.status(400).json({erro: "Requisição inválida. O método PUT exige todos os campos: nick, classe e level"})
//     }

//     const index = guildas.findIndex(j => j.id_guilda === idBuscado)

//     if(index === -1 ){
//         return res.status(404).json({ erro:"Guilda não encontrado"})
//     }

//     guildas[index]={
//         id_guilda: idBuscado,
//         nome,
//         cidade,
//     }

//     res.status(200).json({
//         mensagem: "Guilda atualizado via PUT!",
//         guilda: guildas[index]
//     })
// })

// app.delete('/guilda/:id', (req, res) => {
//     const idBuscado = Number(req.params.id)

//     const index = guildas.findIndex(j => j.id_guilda === idBuscado)

//     if(index === -1){
//         res.status(404).json({erro: "Guilda não encontrado"})
//     }

//     guildas.splice(index, 1)

//     res.status(204).send()
// })

// // Apagar uma guilda
// app.delete('/guilda/:id', (req, res) => {
//     const idBuscado = Number(req.params.id)

//     const index = guildas.findIndex(j => j.id_guilda === idBuscado)

//     if(index === -1){
//         res.status(404).json({erro: "Jogador não encontrado"})
//     }

//     guildas.splice(index, 1) 

//     res.status(204).send()
// })

// export default app


