const {DatabaseSync} = require('node:sqlite')
const arquivo = process.env.NODE_ENV === 'test' ? ':memory:' : 'tarefas.db'
const db = new DatabaseSync(arquivo)

db.exec(`
    CREATE TABLE IF NOT EXISTS tarefas (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        titulo TEXT NOT NULL,
        concluida INTEGER DEFAULT 0
    )
`)

module.exports = db