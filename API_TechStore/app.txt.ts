import express from 'express'
const app = express()
app.use(express.json())

const produtos = [
    {id_produto: 1, nome: "mouse", categoria: "periferico", preco: 100.00, em_estoque: true},
    {id_produto: 2, nome: "monitor", categoria: "periferico", preco: 150.00, em_estoque: true},
    {id_produto: 3, nome: "CPU", categoria: "hardware", preco: 190.00, em_estoque: true}
]

app.get('/produtos', (req, res) =>{
    res.json(produtos)
    res.status(200).json(produtos)
})

app.get('/produtos/:id_produto', (req, res) => {
    const idBuscado = Number(req.params.id_produto)

    const produto = produtos.find(p => p.id_produto === idBuscado)

    if(!produto){
        return res.status(404).json({erro:"Produto não encontrado."})
    }

    res.status(200).json(produto)
})

app.post('/produtos', (req, res) =>{
    const {nome, categoria, preco, em_estoque} = req.body

    if(!nome || !categoria || preco === undefined || em_estoque === undefined){
        return res.status(400).json({erro: "Todos os campos são obrigatórios."})
    }

    const novoProduto = {
        id_produto: produtos.length + 1,
        nome,
        categoria,
        preco,
        em_estoque
    }

    produtos.push(novoProduto)

   

    res.status(201).json(produtos) 
})

app.put('/produtos/:id_produto', (req, res) =>{
    const idBuscado = Number(req.params.id_produto)

    const {nome, categoria, preco, em_estoque} = req.body

    if(!nome || !categoria || preco || em_estoque === undefined){
        return res.status(400).json({erro: "Todos os campos (nome, categoria, preco, em_estoque) são obrigatórios."})
    }

    const index = produtos.findIndex(j => j.id_produto === idBuscado)

    if(index === -1 ){
        return res.status(404).json({ erro:"Produto não encontrado"})
    }

    produtos[index]={
        id_produto: idBuscado,
        nome,
        categoria,
        preco,
        em_estoque
    }

    res.status(200).json({
        mensagem: "Produto atualizado com sucesso!",
        produto: produtos[index]
    })
})

app.patch('/produtos/:id_produto', (req, res) =>{
    const idBuscado = Number(req.params.id_produto)
    const {preco} = req.body

    const index = produtos.findIndex(j => j.id_produto === idBuscado)

    if(index === -1){
        return res.status(404).json({erro: "Produto não encontrado"})
    }

    produtos[index].preco = preco

    res.status(200).json({
        mensagem:"preço atualizado com sucesso!",
        produto: produtos[index]
    })
})

app.delete('/produtos/:id', (req, res) => {
    const idBuscado = Number(req.params.id)

    const index = produtos.findIndex(j => j.id_produto === idBuscado)

    if(index === -1){
        res.status(404).json({erro: "Produto não encontrado"})
    }

    produtos.splice(index, 1) 

    res.status(204).send()
})

export default app
