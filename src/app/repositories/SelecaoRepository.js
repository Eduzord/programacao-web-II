import conexao from "../database/index.js"


class SelecaoRepository {

    async executarQuery(sql, valores = []) {
        try {
            const [rows] = await conexao.query(sql, valores)
            return rows
        } catch (erro) {
            console.error('Erro na query:', erro)
            throw erro
        }
    }

    findAll() {
        const sql = "SELECT * FROM dbselecao.dbcopa"
        return new Promise((resolve, reject) => {
            const resultado = this.executarQuery(sql)
            try{
                const row = JSON.parse(JSON.stringify(resultado))
                return resolve(row)
            } catch(erro){
                return reject(erro)
            }
        })
    }

}



export default new SelecaoRepository()