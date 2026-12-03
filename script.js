
const API_URL = "http://localhost:3000";

const lista = document.getElementById("livros");
const mensagemVazia = document.getElementById("mensagemVazia");
const pesquisaLivros = document.getElementById("pesquisaLivros");

let todosLivros = [];

async function carregarLivros() {
    try {
        const resposta = await fetch(API_URL + "/listar");
        if (!resposta.ok) {
            throw new Error("Erro ao buscar livros");
        }
        const livros = await resposta.json();
        console.log("Livros recebidos:", livros);
        todosLivros = livros;
        exibirLivros(todosLivros);
    } catch (erro) {
        console.error("Erro ao carregar livros:", erro);
        mensagemVazia.hidden = false;
        mensagemVazia.textContent = "Não foi possível carregar os livros.";
    }
}

function exibirLivros(livros) {
    lista.innerHTML = "";
    if (livros.length === 0) {
        mensagemVazia.hidden = false;
        if (todosLivros.length === 0) {
            mensagemVazia.textContent = "Nenhum livro cadastrado";
        } else {
            mensagemVazia.textContent = "Nenhum livro encontrado.";
        }
        lista.appendChild(mensagemVazia);
        return;
    }
    mensagemVazia.hidden = true;
    livros.forEach(livro => {
        criarCard(livro);
    });
}

pesquisaLivros.addEventListener("input", function() {
    const pesquisa = pesquisaLivros.value.toLowerCase();
    const filtrados = todosLivros.filter(livro =>livro.titulo.toLowerCase().includes(pesquisa));
    exibirLivros(filtrados);
});

function criarCard(livro) {

    const card = document.createElement("article");
    card.classList.add("card-livro");

    const capa = document.createElement("div");
    capa.classList.add("capa");

    const imagemCapa = document.createElement("img");
    imagemCapa.src = livro.imagem;
    capa.appendChild(imagemCapa);

    const info = document.createElement("div");
    info.classList.add("info-livro");

    const nomeTitulo = document.createElement("h3");
    nomeTitulo.textContent = livro.titulo;

    const nomeAutor = document.createElement("p");
    nomeAutor.textContent = "Autor: " + livro.autor;

    const nomeDescricao = document.createElement("p");
    nomeDescricao.textContent = "Descrição: " + livro.descricao;

    const data = String(livro.data_lancamento).substring(0, 10);
    const [ano, mes] = data.split("-");

    const meses = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];

    const nomeData = document.createElement("p");
    nomeData.textContent = "Lançamento: " + meses[Number(mes) - 1] + " de " + ano;

    const nomeGenero = document.createElement("p");
    nomeGenero.textContent = "Gênero: " + livro.genero;

    const nomeEstado = document.createElement("p");
    nomeEstado.textContent = "Estado: " + livro.estado;

    const valor = document.createElement("strong");
    valor.classList.add("preco");
    valor.textContent = livro.preco.toLocaleString( "pt-BR", {style: "currency", currency: "BRL"});

    const btnComprar = document.createElement("button");
    btnComprar.type = "button";
    btnComprar.classList.add("btn-comprar");
    btnComprar.textContent = "Comprar";
    btnComprar.addEventListener("click", () => {
});

    info.append( nomeTitulo, nomeAutor, nomeDescricao, nomeData, nomeGenero, nomeEstado, valor, btnComprar);
    card.append(capa, info);
    lista.appendChild(card);
}

carregarLivros();