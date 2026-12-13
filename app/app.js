// Lista de produtos da loja Legacy.
const lista = [];

class Produto {
    constructor(id, nome, imagem, preco, descricao, caracteristicas) {
        this.id = id;
        this.nome = nome;
        this.imagem = imagem;
        this.preco = preco;
        this.descricao = descricao;
        this.caracteristicas = caracteristicas;
    }

    comoCard() {
        const card = document.createElement("article");
        card.setAttribute("class", "jaqueta");
        card.innerHTML = `
            <a class="imagem-jaqueta" href="produto.html#${this.id}">
                <img class="jaqueta-inteira" src="${this.imagem}" alt="${this.nome}">
            </a>
            <div class="dados-jaqueta">
                <h3>${this.nome}</h3>
                <div class="preco-carrinho">
                    <p class="preco">${this.preco}</p>
                    <button class="botao-carrinho" type="button" disabled
                        aria-label="Carrinho ainda não implementado" title="Carrinho ainda não implementado">
                        <img src="imagens/carrinho.png" alt="">
                    </button>
                </div>
                <a class="detalhes-link" href="produto.html#${this.id}">Ver detalhes →</a>
            </div>
        `;
        return card;
    }

    comoRelacionado() {
        const card = document.createElement("article");
        card.className = "produto-relacionado";
        card.innerHTML = `
            <a href="produto.html#${this.id}">
                <img src="${this.imagem}" alt="${this.nome}">
                <div>
                    <h3>${this.nome}</h3>
                    <p class="preco">${this.preco}</p>
                </div>
            </a>
        `;
        return card;
    }


    comoDetalhe() {
        const imagem = document.getElementById("imagem-produto");
        imagem.src = this.imagem;
        imagem.alt = this.nome;
        document.getElementById("nome-produto").textContent = this.nome;
        document.getElementById("preco-produto").textContent = this.preco;
        document.getElementById("descricao-produto").textContent = this.descricao;

        const ul = document.getElementById("caracteristicas-produto");
        ul.innerHTML = "";
        for (let i = 0; i < this.caracteristicas.length; i++) {
            const li = document.createElement("li");
            li.textContent = this.caracteristicas[i];
            ul.append(li);
        }
        document.title = "Legacy | " + this.nome;
    }

    correspondeBusca(nome) {
        return this.nome.toLowerCase().includes(nome.toLowerCase().trim());
    }
}

function criarProdutos() {
    const p1 = new Produto(
        "emrg",
        "Jaqueta Manfinity EMRG",
        "imagens/jaqueta-emrg.jpg",
        "R$ 79,99",
        "Jaqueta preta e cinza com capuz.",
        ["Modelo: Manfinity EMRG", "Cor: preto e cinza"]
    );

    const p2 = new Produto(
        "fleece",
        "Jaqueta Manfinity EMRG Fleece",
        "imagens/jaqueta-fleece.jpg",
        "R$ 131,91",
        "Jaqueta branca de fleece com gola alta.",
        ["Modelo: Manfinity EMRG Fleece", "Cor: branca"]
    );

    const p3 = new Produto(
        "cr7",
        "Jaqueta Cristiano Ronaldo CR7",
        "imagens/jaqueta-cr7-azul.jpg",
        "R$ 78,99",
        "Jaqueta azul-marinho com capuz CR7.",
        ["Modelo: Cristiano Ronaldo CR7", "Cor: azul-marinho"]
    );

    const p4 = new Produto(
        "lula",
        "Jaqueta Lula 13 PT 2026",
        "imagens/jaqueta-lula-vermelha.jpg",
        "R$ 159,90",
        "Jaqueta vermelha com capuz e estampa branca.",
        ["Modelo: Lula 13 PT 2026", "Cor: vermelha"]
    );

    lista.push(p1, p2, p3, p4);
}

function exibirLista(qtd = null, nome = null) {
    const grade = document.querySelector(".grade-produtos");
    if (!grade) return;

    grade.innerHTML = "";
    let produtos = lista;

    if (nome !== null) {
        produtos = lista.filter(item => item.correspondeBusca(nome));
    }

    let tam = produtos.length;
    if (qtd !== null) {
        tam = Math.min(qtd, produtos.length);
    }

    for (let i = 0; i < tam; i++) {
        grade.append(produtos[i].comoCard());
    }

    if (produtos.length === 0) {
        const aviso = document.createElement("p");
        aviso.textContent = "Nenhum produto encontrado.";
        grade.append(aviso);
    }
}

function criarBusca() {
    const grade = document.querySelector(".grade-produtos");
    const formulario = document.createElement("form");
    formulario.id = "busca";
    formulario.className = "filtro-busca";
    formulario.innerHTML = `
        <label for="nome-busca">Buscar jaquetas:</label>
        <input id="nome-busca" type="search" placeholder="Digite o nome do produto...">
        <button class="botao botao-escuro" type="submit">Buscar</button>
    `;
    grade.before(formulario);

    const campo = document.getElementById("nome-busca");

    campo.addEventListener("input", function () {
        exibirLista(null, campo.value);
    });

    formulario.addEventListener("submit", function (e) {
        e.preventDefault();
        exibirLista(null, campo.value);
    });
}

function exibirRelacionados(idAtual) {
    const grade = document.querySelector(".grade-relacionados");
    grade.innerHTML = "";

    for (let i = 0; i < lista.length; i++) {
        if (lista[i].id !== idAtual) {
            grade.append(lista[i].comoRelacionado());
        }
    }
}

function carregarDetalhe() {
    if (!document.body.classList.contains("produto")) return;

    const id = window.location.hash.substring(1);
    const item = lista.find(produto => produto.id === id) || lista[0];
    item.comoDetalhe();
    exibirRelacionados(item.id);
}

window.addEventListener("load", function () {
    criarProdutos();

    if (document.body.classList.contains("inicio")) {
        exibirLista(4);
    } else if (document.body.classList.contains("catalogo")) {
        criarBusca();
        exibirLista();
    } else if (document.body.classList.contains("produto")) {
        carregarDetalhe();
    }
});

window.addEventListener("hashchange", carregarDetalhe);
