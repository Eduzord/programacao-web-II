import e from "express"
import conexao from "../database/index.js"

class SelecaoRepository {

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

    async findAll() {
        const sql = "SELECT * FROM dbselecao.dbcopa"

        try {

            const resultado = await this.executarQuery(sql)
            return resultado

        } catch (erro) {

            throw new Error(erro)

        }


    }

    async findById(id) {
        const sql = "SELECT * FROM dbselecao.dbcopa WHERE id=?"

        try {
            const resultado = await this.executarQuery(sql, [id])
            return resultado
        } catch (erro) {
            throw new Error(erro)
        }

    }

    async createSelecao(params) {
        const sql = "INSERT INTO dbselecao.dbcopa SET ?;"

        try {
            const resultado = await this.executarQuery(sql, [params])
            return resultado
        } catch (erro) {
            console.log(erro)
            throw new Error(erro)
        }


    }

    async updateSelecao(id, params) {

        const sql = "UPDATE dbselecao.dbcopa SET ? WHERE id = ?;"
        try {
            const resultado = await this.executarQuery(sql, [params, id])
            return resultado
        } catch (erro) {
            console.log(erro)
            throw new Error(erro)
        }


    }

    async deleteSelecao(id) {
        const sql = "DELETE FROM dbselecao.dbcopa WHERE id=?"
        try {
            const resultado = await this.executarQuery(sql, [id])
            return resultado
        } catch (erro) {
            console.log(erro)
            throw new Error(erro)
        }

    }
}

export default new SelecaoRepository()