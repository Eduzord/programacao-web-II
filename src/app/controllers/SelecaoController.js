import conexao from "../database/index.js"
import SelecaoRepository from "../repositories/SelecaoRepository.js"

class SelecaoController {

    // função helper
    async executarQuery(sql, valores = []) {
        try {
            const [rows] = await conexao.query(sql, valores)
            return rows
        } catch (erro) {
            console.error('Erro na query:', erro)
            throw erro
        }
    }

    //Listar tudo
    async index(req, res) {
        try {
            const row = await SelecaoRepository.findAll();
            if (!row || row.length === 0) {
                return res.status(404).json({ erro: "Nenhuma seleção encontrada" })
            }
            res.status(200).json(row)
        } catch (erro) {
            res.status(500).json({ erro: "Erro ao encontrar seleção" })
        }

    }

    // Listar por id
    async show(req, res) {

        const id = req.params.id

        try {
            const row = await SelecaoRepository.findById(id)

            if (!row || row.length === 0) {
                return res.status(404).json({ erro: "Seleção não encontrada" })
            }

            res.status(200).json(row)
        } catch (erro) {
            console.log(erro)
            res.status(500).json({ erro: "Erro ao encontrar seleção {erro}" })

        }
    }

    // Criar dados
    async store(req, res) {
        const params = req.body
        

        try {
            
            const row = await SelecaoRepository.createSelecao(params)
            res.status(201).json(row)
        } catch (erro) {
            console.log(erro)
            res.status(500).json({ erro: "Erro ao inserir seleção" })
        }


    }


    // Atualizar dados
    async update(req, res) {
        const id = req.params.id
        const params = req.body
        try {
            const row = await SelecaoRepository.updateSelecao(id,params)
            res.status(201).json(row)
        } catch (erro) {
            console.log(erro)
            res.status(500).json({ erro: "Erro ao atualizar seleção" })
        }



    }

    // Deletar dados
    async delete(req, res) {
        const id = req.params.id
        try {
            const row = await SelecaoRepository.deleteSelecao(id)
            res.status(204).json(row)
        } catch (erro) {
            console.log(erro)
            res.status(500).json({ erro: "Erro ao deletar seleção" })
        }
    }

}
// Padrão singleton
export default new SelecaoController()