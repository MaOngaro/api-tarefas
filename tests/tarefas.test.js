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

test('GET /tarefas/:id devolve a tarefa', async () => {
    const criada = await request(app).post('/tarefas').send({ titulo: 'Varrer o chão' })
    const id = criada.body.id

    const resposta = await request(app).get(`/tarefas/${id}`)

    expect(resposta.statusCode).toBe(200)
    expect(resposta.body.titulo).toBe('Varrer o chão')
    expect(resposta.body.concluida).toBe(false)
})

test('GET /tarefas/:id dá 404 quando não existe', async () => {
    const resposta = await request(app).get('/tarefas/999')

    expect(resposta.statusCode).toBe(404)
    expect(resposta.body).toEqual({ erro: "Tarefa não encontrada." })
})

test('PUT /tarefas/:id atualiza a tarefa', async () => {
    const criada = await request(app).post('/tarefas').send({ titulo: 'Regar as plantas' })
    const id = criada.body.id

    const resposta = await request(app).put(`/tarefas/${id}`).send({ titulo: 'Regar as plantas', concluida: true })
    expect(resposta.statusCode).toBe(200)

    const conferencia = await request(app).get(`/tarefas/${id}`)
    expect(conferencia.body.concluida).toBe(true)
})

test('PUT /tarefas/:id dá 404 quando não existe', async () => {
    const resposta = await request(app).put('/tarefas/999').send({ titulo: 'Qualquer', concluida: true })

    expect(resposta.statusCode).toBe(404)
    expect(resposta.body).toEqual({ erro: "Tarefa não encontrada." })
})

test('DELETE /tarefas/:id apaga a tarefa', async () => {
    const criada = await request(app).post('/tarefas').send({ titulo: 'Limpar a caixinha' })
    const id = criada.body.id

    const resposta = await request(app).delete(`/tarefas/${id}`)
    expect(resposta.statusCode).toBe(204)

    const conferencia = await request(app).get(`/tarefas/${id}`)
    expect(conferencia.statusCode).toBe(404)
})

test('DELETE /tarefas/:id dá 404 quando não existe', async () => {
    const resposta = await request(app).delete('/tarefas/999')

    expect(resposta.statusCode).toBe(404)
    expect(resposta.body).toEqual({ erro: "ID não localizado." })
})