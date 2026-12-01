const API_URL = "http://localhost:3000"

const btnCadastrar = document.getElementById('btnCadastrar')
const btnCancelar = document.getElementById('btnCancelar')
const modal = document.getElementById('modalCadastro')
const form = document.getElementById('formLivro')
const lista = document.getElementById('listarLivros')
const mensagemVazia = document.getElementById('mensagemVazia')

let idEditando = null

btnCadastrar.addEventListener("click", () => {
    modal.showModal();
})

btnCancelar.addEventListener("click", () => {
    modal.close();
})
modal.addEventListener("close",()=>{
    idEditando = null
    form.reset()
})

//Carregando as informações do BD (GET)
async function carregarLivros() {
    try {
        const resposta = await fetch(API_URL + '/listar')
        const livros = await resposta.json()

        lista.innerHTML = ""

        if (livros.length === 0) {
            mensagemVazia.hidden = false
            lista.appendChild(mensagemVazia)
            return
        }
        mensagemVazia.hidden = true
        
        //Renderizar
        livros.forEach(livro => {
            criarCard(livro.titulo, livro.autor, livro.genero, livro.imagem, livro.preco, livro.id)
        })
    } catch (erro) {
        console.error("Erro ao carregar livros:", erro)
        alert("Não foi possivel conectar ao servidor")
    }
}

//Escolhe o que o submit vai fazer
form.addEventListener("submit", async (evento) => {
    evento.preventDefault()
    if(idEditando){
        await atualizarLivro(idEditando)
    }else{
        await cadastrarLivro()
    }
})

//Cadastrar novo Jogo (post)
async function cadastrarLivro() {
    const novoLivro = {
        titulo: document.getElementById("titulo").value.trim(),
        autor: document.getElementById("autor").value.trim(),
        genero: document.getElementById("genero").value.trim(),
        imagem: document.getElementById("imagem").value.trim(),
        preco: Number(document.getElementById("preco").value)
    }
    try {
        const resposta = await fetch(API_URL + '/cadastrar', {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(novoLivro)
        })
        if (resposta.ok) {
            modal.close()
            carregarLivros()
        }else{
            alert("Erro ao salvar livro. Verificar database")
        }
    }catch (erro){
        console.error("Erro na requisição:", erro)
        alert("Erro de conexão com o servidor")
    }
  
}

async function atualizarLivro(id) {
    const livroAtualizado = {
        titulo: document.getElementById("titulo").value.trim(),
        autor: document.getElementById("autor").value.trim(),
        genero: document.getElementById("genero").value.trim(),
        imagem: document.getElementById("imagem").value.trim(),
        preco: Number(document.getElementById("preco").value)
    }
    try{
        const resposta = await fetch(API_URL + '/atualizar/'+ id,{
            method:"PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(livroAtualizado)
        })
        if(resposta.ok){
            modal.close()
            carregarLivros()
        }else {
            alert("Erro ao atualizar livro. Verificar BD")
        }
    }catch (erro){
        console.error("Erro na requisição:", erro)
        alert("Erro de conexão com o servidor")
    }
}
async function deletarLivro(id) {
    try{
        const resposta = await fetch(API_URL + '/deletar/' + id,{
            method:"DELETE"
        })
        if(resposta.ok){
            carregarLivros()
        }else{
            alert("Erro ao deletar jogo")
        }
    }catch (erro){
        console.error("Erro na requisição:",erro)
        alert("Erro de conexão com o servidor")
    }
    
}

function criarCard(titulo,  autor, genero, imagem, preco, id){
    const card = document.createElement("article")
    card.classList.add("card-livro")

    const capa = document.createElement("div")
    capa.classList.add("capa")

    const imagemCapa = document.createElement("img")
    imagemCapa.src = imagem
    capa.appendChild(imagemCapa)

    const info = document.createElement("div")
    info.classList.add("info-livro")

    const titulo = document.createElement("h3")
    titulo.textContent = titulo

    const nomeAutor = document.createElement("p")
    nomeAutor.textContent = "Autor: " + autor;

    const nomeGenero = document.createElement("p")
    nomeGenero.textContent = "Gênero: " + genero;

    const valor = document.createElement("strong")
    valor.classList.add("preco")
    valor.textContent =(prec).toLocaleString("pt-BR", { style: "currency", currency: "BRL" }
)
    //Botões para editar e excluir
    const acoesCard = document.createElement("div")
    acoesCard.classList.add("acoes-card")
    
    //Editar
    const btnEditar = document.createElement("button")
    btnEditar.type = "button"
    btnEditar.classList.add("btn-editar")
    btnEditar.textContent = "Editar"
    //Função ao clicar
    btnEditar.addEventListener("click",() => {
        idEditando = id
        document.getElementById("titulo").value = titulo 
        document.getElementById("autor").value = autor
        document.getElementById("genero").value = genero
        document.getElementById("imagem").value = imagem
        document.getElementById("preco").value = preco
        modal.showModal()
    }) 
    const btnExcluir = document.createElement("button")
    btnExcluir.type = "button"
    btnExcluir.classList.add("btn-excluir")
    btnExcluir.textContent = "Excluir"
    btnExcluir.addEventListener("click",()=>deletarJogo(id))   

    acoesCard.append(btnEditar, btnExcluir)
    info.append(titulo, nomeAutor, nomeGenero, valor, acoesCard)
    card.append(capa, info)
    lista.append(card)
}
carregarJogos()