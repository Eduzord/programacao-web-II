//Uma das formas de importar (commomJS)
// const express = require('express')
// app = express()

//Forma ECMAScript de importar
import express from 'express'
const app = express()

//foi para o server.js
// const port = 3000

// Criando uma rota padrão (ou raiz) 
//get é uma property que permite definir uma rota
//Sempre vai receber uma requisição (req) e devolver uma response (res)
app.get('/', (req, res) => {
    res.send('<h1>Hello world!!</h1>')

})

// Indicar para o express ler o body como json

app.use(express.json())

// Mock para passar no send da rota selecoes
const selecoes = [
    {
        id: 1,
        selecao: "Brasil",
        grupo: "C"
    },
    {
        id: 2,
        selecao: "EUA",
        grupo: "A"
    },
    {
        id: 3,
        selecao: "Canada",
        grupo: "B"
    }
]

function findByIndex(index) {
    return selecoes.find(selecao => selecao.id == index)
}



app.get('/selecoes', (req, res) => {

    res.status(200).send(selecoes)


})
app.post('/selecoes', (req, res) => {
    selecoes.push(req.body)
    res.status(200).send("Seleção cadastrada com sucesso!")


})
app.get('/selecoes/:id', (req, res) => {

    res.json(findByIndex(req.params.id))


})
app.delete('/selecoes/:id', (req, res) => {
    let index = selecoes.findIndex(selecao => selecao.id == req.params.id)

    if (index === -1) {
        return res.status(404).send('Seleção não encontrada')
    }

    if (index !== -1) {
        selecoes.splice(index, 1)
    }
    res.send("Seleção deletada com sucesso!!")


})

app.put('/selecoes/:id', (req, res) => {
    let index = selecoes.findIndex(selecao => selecao.id == req.params.id)
    let dados = req.body

    if (index === -1) {
        return res.status(404).send('Seleção não encontrada')
    }


    selecoes[index] = {
        ...selecoes[index],
        ...dados,
        id:req.params.id,
    }

    res.send("Seleção alterada com sucesso!!").status(200).json(selecoes[index])


})


//Escutando a porta
// foi para o server.js
// app.listen(port, () => {
//     console.log(`Servidor rodando http://localhost:${port}`)
// })


export default app