// IMPORTAÇÕES 
import express from 'express' // azul: oq eu quero importar,  bege: de onde vou impotar
 
// Igualar os valores de express, tudo que o express tem vai estar na variavel para ser usada -  Azul de cima = amarelo
const app = express() 

// Cominucação entre um aplicação diferentes 
app.use(express.json()) // .json: linguagem a ser entendida

// um array de objetos (armazena informações) - Não é comum fazer
const jogadores = [
    {id: 1, nick: "Faker", classe: "Guerreiro", level: 50},
    {id: 2, nick: "Jukes", classe: "Mago", level: 99},
]

// Rotas - Baseado em requisições e respostas
app.get('/', (req, res) =>{
    res.json({mensagem: "Aetheria API Online!"})
}) // get traz informação

app.get('/jogadores', (req, res) =>{
    res.json(jogadores)
})

app.get('/jogadores/:id', (req, res) => {
    const idBuscado = Number(req.params.id)

    const jogador = jogadores.find( j => j.id === idBuscado)

    if(!jogador){// if preenchido = True - if vazio = False - ! inverte: False vira True, True vira False
        return res.status(404).json({erro:"Jogador não encnontrado"}) // Não encontro
    }

    res.status(200).json(jogador)


}) // :id - Os : transforma em variavel 

app.post('/jogadores', (req, res) =>{
    const {nick, classe, level} = req.body

    const novoJogador = {
        id: jogadores.length + 1,
        nick,
        classe,
        level
    }

    jogadores.push(novoJogador)

    res.status(201).json(jogadores) // 201 Criado
})

app.put('/jogadores/:id', (req, res) =>{
    const idBuscado = Number(req.params.id)

    const {nick, classe, level} = req.body

    if(!nick || !classe || level === undefined){
        return res.status(400).json({erro: "Requisição inválida. O método PUT exige todos os campos: nick, classe e level"})
    }

    const index = jogadores.findIndex(j => j.id === idBuscado)

    if(index === -1 ){
        return res.status(404).json({ erro:"Jogador não encontrado"})
    }

    jogadores[index]={
        id: idBuscado,
        nick,
        classe,
        level: Number(level)
    }

    res.status(200).json({
        mensagem: "Jogador atualizado via PUT!",
        jogador: jogadores[index]
    })
})

app.patch('/jogadores/:id', (req, res) =>{
    const idBuscado = Number(req.params.id)
    const {level} = req.body

    const index = jogadores.findIndex(j => j.id === idBuscado)

    if(index === -1){
        return res.status(400).json({erro: "Jogador não encontrado"})
    }

    jogadores[index].level = level;

    res.status(200).json({
        mensagem:"Level atualizado com sucesso via PACTH",
        jogador: jogadores[index]
    })
})

app.delete('/jogadores/:id', (req, res) => {
    const idBuscado = Number(req.params.id)

    const index = jogadores.findIndex(j => j.id === idBuscado)

    if(index === -1){
        res.status(404).json({erro: "Jogador não encontrado"})
    }

    jogadores.splice(index, 1) //apagar

    res.status(204).send()
})
// EXERCÍCIO: Criação da parte de guildas________________________

// Lista de guildas já existentes
const guildas = [
    {id_guilda: 1, nome: "os melhores", cidade: "Salto"},
    {id_guilda: 2, nome: "do lado", cidade: "Itu"},
]

// Quando pesquisa guilda, aparecerá a lista
app.get('/guilda', (req, res) =>{
    res.json(guildas)
})

// Buscar guilda pelo id
app.get('/guilda/:id', (req, res) => {
    const idBuscado = Number(req.params.id)

    const guilda = guildas.find( j => j.id_guilda === idBuscado)

    if(!guilda){
        return res.status(404).json({erro:"Guilda não encnontrado"}) 
    }

    res.status(200).json(guilda)
})

// Nova guilda
app.post('/guilda', (req, res) =>{
    const {nome, cidade} = req.body

    const novaGuilda = {
        id_guilda: guildas.length + 1,
        nome,
        cidade
    }

    guildas.push(novaGuilda)

    res.status(201).json(guildas) 
})

// Atualizando uma informação
app.put('/guilda/:id', (req, res) =>{
    const idBuscado = Number(req.params.id)

    const {nome, cidade} = req.body

    if(!nome || !cidade){
        return res.status(400).json({erro: "Requisição inválida. O método PUT exige todos os campos: nick, classe e level"})
    }

    const index = guildas.findIndex(j => j.id_guilda === idBuscado)

    if(index === -1 ){
        return res.status(404).json({ erro:"Guilda não encontrado"})
    }

    guildas[index]={
        id_guilda: idBuscado,
        nome,
        cidade,
    }

    res.status(200).json({
        mensagem: "Guilda atualizado via PUT!",
        guilda: guildas[index]
    })
})

app.delete('/guilda/:id', (req, res) => {
    const idBuscado = Number(req.params.id)

    const index = guildas.findIndex(j => j.id_guilda === idBuscado)

    if(index === -1){
        res.status(404).json({erro: "Guilda não encontrado"})
    }

    guildas.splice(index, 1)

    res.status(204).send()
})

// Apagar uma guilda
app.delete('/guilda/:id', (req, res) => {
    const idBuscado = Number(req.params.id)

    const index = guildas.findIndex(j => j.id_guilda === idBuscado)

    if(index === -1){
        res.status(404).json({erro: "Jogador não encontrado"})
    }

    guildas.splice(index, 1) 

    res.status(204).send()
})

export default app


