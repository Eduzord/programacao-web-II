//Uma das formas de importar (commomJS)
// const express = require('express')
// app = express()

//Forma ECMAScript de importar
import express, { response } from 'express'
import conexao from './app/database/index.js'
import SelecaoController from './app/controllers/SelecaoController.js'

const app = express()


app.get('/', (req, res) => {
    res.send('<h1>Hello world!!</h1>')

})

// Indicar para o express ler o body como json

app.use(express.json())



app.get('/selecoes', (req,res) => SelecaoController.index(req,res))




app.get('/selecoes/:id', (req,res) => SelecaoController.show(req,res))


app.post('/selecoes',  (req,res) => SelecaoController.store(req,res))


app.delete('/selecoes/:id', (req,res) => SelecaoController.delete(req,res))


app.put('/selecoes/:id', (req,res) => SelecaoController.update(req,res))

export default app