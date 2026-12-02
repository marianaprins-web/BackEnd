// Ativar a biblioteca
import mysql from 'mysql2/promise' // /promise: Trabalha com a promessa de uma resposta pois é uma afunção assíncrona, espera e promete um retorno

// Garante que o projeto alcançe o banco de dados
const db = mysql.createPool({
    host:'localhost',
    user: 'root',
    password: 'root',
    database: 'aetheria_db_b',
    port: 3306, // A porta do bando de dados - Sempre 3306
    waitForConnections: true, // esperar por conexões ativas
    connectionLimit: 10, // limites de conexão
    queueLimit: 0 // não terá fila de conexão
})

export default db // Importa o arquivo