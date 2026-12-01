const request = require('supertest')
const app = require('../app')

test('GET /tarefas devolve uma lista vazia', async () => {
    const resposta = await request(app).get('/tarefas')

    expect(resposta.statusCode).toBe(200)
    expect(resposta.body).toEqual([])
})