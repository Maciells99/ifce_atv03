require('dotenv').config()
const express = require('express')
const app = express()

// Port onde roda o servidor
const port = process.env.PORT || 5000

// Configuração para lidar com JSON
app.use(express.json())

// Banco em memória
let temas = [
    { id: 1, nome: 'Tema 1', categorias: [{ id: 1, nome: 'Categoria 1' }] },
    { id: 2, nome: 'Tema 2', categorias: [{ id: 2, nome: 'Categoria 2' }] }
]

// Funções auxiliares
const gerarId = (lista) => (lista.length ? Math.max(...lista.map(i => i.id)) + 1 : 1)


// Rota autor
app.get('/autor', (req, res) => {
    if (req.get('Accept') === 'application/json') {
        res.json({ autor: "Maciel Lima de Souza - Tudo certo!" })
    } else {
        res.send('<h1>Maciel Lima de Souza</h1>')
    }
})


// ================== TEMAS ==================

// GET - Listar todos os temas
app.get('/tema', (req, res) => {
    res.json(temas)
})

// POST - Criar um novo tema
app.post('/tema', (req, res) => {
    if (!req.body.nome) {
        return res.status(400).json({ error: 'Campo nome é obrigatório' })
    }
    const novoTema = { id: gerarId(temas), nome: req.body.nome, categorias: [] }
    temas.push(novoTema)
    res.status(201).json(novoTema)
})

// PUT - Atualizar tema
app.put('/tema/:id', (req, res) => {
    const id = parseInt(req.params.id)
    const tema = temas.find(t => t.id === id)
    if (!tema) return res.status(404).json({ error: 'Tema não encontrado' })

    tema.nome = req.body.nome || tema.nome
    res.json(tema)
})

// DELETE - Excluir tema
app.delete('/tema/:id', (req, res) => {
    const id = parseInt(req.params.id)
    temas = temas.filter(t => t.id !== id)
    res.json({ message: `Tema com ID ${id} excluído` })
})


// ================== CATEGORIAS ==================

// GET - Listar categorias de um tema
app.get('/tema/:id/categorias', (req, res) => {
    const tema = temas.find(t => t.id === parseInt(req.params.id))
    if (!tema) return res.status(404).json({ error: 'Tema não encontrado' })

    res.json(tema.categorias)
})

// POST - Adicionar categoria em um tema
app.post('/tema/:id/categorias', (req, res) => {
    const tema = temas.find(t => t.id === parseInt(req.params.id))
    if (!tema) return res.status(404).json({ error: 'Tema não encontrado' })

    if (!req.body.nome) {
        return res.status(400).json({ error: 'Campo nome é obrigatório' })
    }

    const novaCategoria = { id: gerarId(tema.categorias), nome: req.body.nome }
    tema.categorias.push(novaCategoria)
    res.status(201).json(novaCategoria)
})

// PUT - Atualizar categoria de um tema
app.put('/tema/:id/categorias/:categoriaId', (req, res) => {
    const tema = temas.find(t => t.id === parseInt(req.params.id))
    if (!tema) return res.status(404).json({ error: 'Tema não encontrado' })

    const categoria = tema.categorias.find(c => c.id === parseInt(req.params.categoriaId))
    if (!categoria) return res.status(404).json({ error: 'Categoria não encontrada' })

    categoria.nome = req.body.nome || categoria.nome
    res.json(categoria)
})

// DELETE - Excluir categoria de um tema
app.delete('/tema/:id/categorias/:categoriaId', (req, res) => {
    const tema = temas.find(t => t.id === parseInt(req.params.id))
    if (!tema) return res.status(404).json({ error: 'Tema não encontrado' })

    tema.categorias = tema.categorias.filter(c => c.id !== parseInt(req.params.categoriaId))
    res.json({ message: `Categoria com ID ${req.params.categoriaId} excluída` })
})


// Inicia o servidor
app.listen(port, () => {
    console.log(`Servidor rodando na porta: ${port}`)
})
