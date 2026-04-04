require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const app = express()
const cors = require('cors')

app.use(cors())
app.use(express.json())

mongoose.connect(process.env.MONGO_URL)
.then(() => console.log('Conectado ao MongoDB'))
.catch((error) => console.error('Erro ao conectar ao MongoDB:', error));

const usuarioSchema = new mongoose.Schema({
    nome: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    idade: { type: Number, required: true }
}, { timestamps: true })

const Usuario = mongoose.model('Usuario', usuarioSchema)

app.get('/usuarios', async (request, response) => {
    try {
        const usuarios = await Usuario.find()
        response.status(200).json(usuarios)
    } catch (error) {
        response.status(500).json({error: 'Erro ao buscar usuários'})
    }
})

app.post('/usuarios', async (request, response) => {
    try {
        const { nome, email, idade } = request.body
        
        if(!nome || !email || !idade) {
            return response.status(400).json({error: 'Todos os campos são obrigatórios'})
        }
        
        const usuario = await Usuario.create(request.body)
        response.status(201).json(usuario)
    } catch (error) {
        response.status(500).json({error: 'Erro ao criar usuário'})
    }
})

app.put('/usuarios/:id', async (request, response) => {
    try {
        const { id } = request.params
        const usuario = await Usuario.findByIdAndUpdate(id, request.body, { new: true })
    
        if (!usuario) {
            return response.status(404).json({error: 'Usuário não encontrado'})
        }
    
        response.status(200).json(usuario)
    } catch (error) {
        response.status(500).json({error: 'Erro ao atualizar usuário'})
    }
})

app.delete('/usuarios/:id', async (request, response) => {
    try {
        const { id } = request.params
        const usuario = await Usuario.findByIdAndDelete(id)    
        
        if (!usuario) {
            return response.status(404).json({error: 'Usuário não encontrado'})
        }    
        
        response.status(200).json({message: 'Usuário deletado com sucesso', usuario: usuario})
    } catch (error) {
        response.status(500).json({error: 'Erro ao deletar usuário'})
    }
})

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000")
})