const API_URL = "http://localhost:3000";

const btnCadastrar = document.getElementById("btnCadastrar");
const btnCancelar = document.getElementById("btnCancelar");
const modal = document.getElementById("modalCadastro");
const form = document.getElementById("formLivro");
const lista = document.getElementById("listarLivros");
const mensagemVazia = document.getElementById("mensagemVazia");
const tituloModal = document.getElementById("tituloModal");

let idEditando = null;

btnCadastrar.addEventListener("click", () => {
    idEditando = null;
    form.reset();
    tituloModal.textContent = "Novo Livro";
    modal.showModal();
});

btnCancelar.addEventListener("click", () => {
    modal.close();
});

modal.addEventListener("close", () => {
    idEditando = null;
    form.reset();
});

async function carregarLivros() {
    try {
        const resposta = await fetch(API_URL + "/listar");
        if (!resposta.ok) {
            throw new Error("Erro ao buscar livros");
        }
        const livros = await resposta.json();
        lista.innerHTML = "";
        if (livros.length === 0) {
            mensagemVazia.hidden = false;
            lista.appendChild(mensagemVazia);
            return;
        }
        mensagemVazia.hidden = true;
        livros.forEach(livro => {
            criarCard(livro);
        });
    } catch (erro) {
        console.error("Erro ao carregar livros:", erro);
        lista.innerHTML = "";
        mensagemVazia.hidden = false;
        mensagemVazia.textContent = "Não foi possível carregar os livros.";
        lista.appendChild(mensagemVazia);
    }
}

form.addEventListener("submit", async (evento) => {
    evento.preventDefault();
    if (idEditando !== null) {
        await atualizarLivro(idEditando);
    } else {
        await cadastrarLivro();
    }

});

function obterDadosFormulario() {
    return {
        titulo: document.getElementById("titulo").value.trim(),
        autor: document.getElementById("autor").value.trim(),
        descricao: document.getElementById("descricao").value.trim(),
        data_lancamento: document.getElementById("data_lancamento").value,
        genero: document.getElementById("genero").value.trim(),
        imagem: document.getElementById("imagem").value.trim(),
        quantidade: Number(document.getElementById("quantidade").value),
        estado: document.getElementById("estado").value,
        preco: Number(document.getElementById("preco").value)
    };
}

async function cadastrarLivro() {
    const novoLivro = obterDadosFormulario();
    try {
        const resposta = await fetch(API_URL + "/cadastrar", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(novoLivro)
        });
        if (resposta.ok) {
            alert("Livro cadastrado com sucesso!");
            modal.close();
            carregarLivros();
        } else {
            alert("Erro ao cadastrar livro.");
        }
    } catch (erro) {
        console.error("Erro:", erro);
        alert("Erro de conexão com o servidor.");
    }
}

async function atualizarLivro(id) {
    const livroAtualizado = obterDadosFormulario();
    try {
        const resposta = await fetch(API_URL + "/atualizar/" + id, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(livroAtualizado)
        });
        if (resposta.ok) {
            alert("Livro atualizado com sucesso!");
            modal.close();
            carregarLivros();
        } else {
            alert("Erro ao atualizar livro.");
        }
    } catch (erro) {
        console.error("Erro:", erro);
        alert("Erro de conexão com o servidor.");
    }
}

async function deletarLivro(id) {
    const confirmar = confirm("Tem certeza que deseja excluir este livro?");
    if (!confirmar) {
        return;
    }
    try {
        const resposta = await fetch(API_URL + "/deletar/" + id, {
            method: "DELETE"
        });
        if (resposta.ok) {
            alert("Livro excluído com sucesso!");
            carregarLivros();
        } else {
            alert("Erro ao excluir livro.");
        }
    } catch (erro) {
        console.error("Erro:", erro);
        alert("Erro de conexão com o servidor.");

    }

}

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
    nomeData.textContent = "Lançamento: " +
        meses[Number(mes) - 1] + " de " + ano;

    const nomeGenero = document.createElement("p");
    nomeGenero.textContent = "Gênero: " + livro.genero;

    const nomeQuantidade = document.createElement("p");
    nomeQuantidade.textContent = "Quantidade: " + livro.quantidade;

    const nomeEstado = document.createElement("p");
    nomeEstado.textContent = "Estado: " + livro.estado;

    const valor = document.createElement("strong");
    valor.classList.add("preco");
    valor.textContent = Number(livro.preco).toLocaleString("pt-BR",{style: "currency", currency: "BRL"});

    const acoesCard = document.createElement("div");
    acoesCard.classList.add("acoes-card");
    const btnEditar = document.createElement("button");
    btnEditar.type = "button";
    btnEditar.classList.add("btn-editar");
    btnEditar.textContent = "Editar";
    btnEditar.addEventListener("click", () => {
        idEditando = livro.id;
        document.getElementById("titulo").value = livro.titulo;
        document.getElementById("autor").value = livro.autor;
        document.getElementById("descricao").value = livro.descricao;
        document.getElementById("data_lancamento").value = data.substring(0, 10);
        document.getElementById("genero").value = livro.genero;
        document.getElementById("imagem").value = livro.imagem;
        document.getElementById("quantidade").value = livro.quantidade;
        document.getElementById("estado").value = livro.estado;
        document.getElementById("preco").value = livro.preco;
        tituloModal.textContent = "Editar Livro";
        modal.showModal();

    });

    const btnExcluir = document.createElement("button");
    btnExcluir.type = "button";
    btnExcluir.classList.add("btn-excluir");
    btnExcluir.textContent = "Excluir";
    btnExcluir.addEventListener("click", () => {
        deletarLivro(livro.id);
    });
    acoesCard.append(btnEditar, btnExcluir);

    info.append(nomeTitulo, nomeAutor, nomeDescricao, nomeData, nomeGenero, nomeQuantidade, nomeEstado, valor, acoesCard);
    card.append(capa, info);
    lista.appendChild(card);

}
carregarLivros();