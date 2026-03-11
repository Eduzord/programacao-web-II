import { Router } from "express";
import express from 'express'
import SelecaoController from "./app/controllers/SelecaoController.js";

const router = express.Router();

router.get('/', (req, res) => {
    res.send('<h1>Hello world!!</h1>')

})

router.get('/selecoes', (req,res) => SelecaoController.index(req,res))

router.get('/selecoes/:id', (req,res) => SelecaoController.show(req,res))

router.post('/selecoes',  (req,res) => SelecaoController.store(req,res))

router.delete('/selecoes/:id', (req,res) => SelecaoController.delete(req,res))

router.put('/selecoes/:id', (req,res) => SelecaoController.update(req,res))

export default router