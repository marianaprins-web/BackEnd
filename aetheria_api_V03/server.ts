import app from './app.ts'

// Configurar o ambiente: Em maiusculo 
const PORT = 3000
app.listen(PORT, () => {
    console.log(`Servidor Aetheria rodando na porta em http://localhost:${PORT}`)
})

// Rodar: node --watch server.ts - Usa o node pra buscar o arquivo, watch fica de olho no arquivo, acampanhando alterações no API
// Ctrl + C: Para o servidor



