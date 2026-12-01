const request = require('supertest')
const app = require('../app')

test('GET /tarefas devolve uma lista vazia', async () => {
    const resposta = await request(app).get('/tarefas')

    expect(resposta.statusCode).toBe(200)
    expect(resposta.body).toEqual([])
})

test('POST /tarefas cria uma tarefa', async () => {
    const resposta = await request(app).post('/tarefas').send({ titulo: 'Regar as plantas' })

    expect(resposta.statusCode).toBe(201)
    expect(resposta.body.titulo).toBe('Regar as plantas')
    expect(resposta.body.concluida).toBe(false)
})

test('POST /tarefas recusa título vazio', async () => {
    const resposta = await request(app).post('/tarefas').send({ titulo: "" })

    expect(resposta.statusCode).toBe(400)
    expect(resposta.body).toEqual({ erro: "Adicione o título." })
})