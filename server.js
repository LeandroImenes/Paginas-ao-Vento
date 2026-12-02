const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "paginas_vento"
})

db.connect((erro)=>{
    if(erro){
        console.error("Erro ao conectar:", erro)
    }else{
        console.log("Conectado ao BD")
    }
})

const login = async (req, res) => {
  const { email, senha } = req.body;

  if (!email || !senha) {
    return res.status(400).json({ erro: 'Preencha email e senha.' });
  }
  try {
    const [rows] = await db.promise().query(
      'SELECT id, nome, email FROM admin WHERE email = ? AND senha = ?',
      [email, senha]
    );
    if (rows.length === 0) {
      return res.status(401).json({ erro: 'Email ou senha incorretos.' });
    }
    return res.status(200).json({ 
      mensagem: 'Login realizado com sucesso!',
      usuario: rows[0],
      redirectUrl: 'http://127.0.0.1:5500/client/admin.html' 
    });
  } catch (err) {
    return res.status(500).json({ erro: err.message });
  }
};

const mostrarLivros =(req, res) => {
    const sql = "SELECT id, titulo, autor, descricao, data_lancamento, genero, imagem, quantidade, estado, preco FROM livros"
    db.query(sql,(erro, resultados)=>{
    if(erro){
        return res.status(500).send("Erro ao consultar o BD")
        }
        res.send(resultados)
    })
}

const novoLivro = (req, res)=>{
    const{titulo, autor, descricao, data_lancamento, genero, imagem, quantidade, estado, preco} = req.body

    if(titulo && autor && descricao && data_lancamento && genero && imagem && quantidade && estado && preco){
        const sql = "INSERT INTO livros (titulo, autor, descricao, data_lancamento, genero, imagem, quantidade, estado, preco) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)";
        const valores = [titulo, autor, descricao, data_lancamento, genero, imagem, quantidade, estado, preco];

        db.query(sql, valores,(erro, resultado) => {
            if(erro){
                return res.status(500).send("Erro ao inserir livro")
            }
            res.send("Livro cadastrado com sucesso")
        })
    }else{
        res.status(400).send("Erro: Preencho todos os campos")
    }
}

const atualizarLivro = (req, res)=>{
    const {id} = req.params
    const {titulo, autor, descricao, data_lancamento, genero, imagem, quantidade, estado, preco} = req.body

    if(titulo && autor && descricao && data_lancamento && genero && imagem && quantidade && estado && preco){
        const sql = "UPDATE livros SET titulo = ?, autor = ?, descricao = ?, data_lancamento = ?, genero = ?, imagem = ?, quantidade = ?, estado = ?, preco = ? WHERE id = ?"
        const valores = [titulo, autor, descricao, data_lancamento, genero, imagem, quantidade, estado, preco, id]

        db.query(sql,valores,(erro, resultado)=>{
            if(erro){
                return res.status(500).send("Erro ao atualizar livro")
            }
            res.send("Livro atualizado com sucesso")
        })
    }else{
        res.status(400).send("Erro: Preencha todos os campos")
    }
}

const deletarLivro = (req, res)=>{
    const{id}=req.params
    const sql="DELETE FROM livros WHERE id = ?"

    db.query(sql,[id],(erro,resultado)=>{
        if(erro){
            return res.status(500).send("Erro ao deletar jogo")
        }
        res.send("Jogo deletado com sucesso")
    })
}


const app = express()

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended: true}))

const porta = 3000

app.post("/login", login)
app.get("/listar", mostrarLivros)
app.post("/cadastrar", novoLivro)
app.put("/atualizar/:id", atualizarLivro)
app.delete("/deletar/:id", deletarLivro)

app.listen(porta, ()=>{
    console.log(`Servidor rodando (alegria) porta ${porta}`)
})