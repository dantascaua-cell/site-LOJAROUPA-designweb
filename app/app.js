const produtos = {
  emrg: {
    nome: "Jaqueta Manfinity EMRG",
    imagem: "imagens/jaqueta-emrg.jpg",
    preco: "R$ 79,99",
    descricao: "Jaqueta preta e cinza com capuz.",
    caracteristicas: ["Modelo: Manfinity EMRG", "Cor: preto e cinza"]
  },
  fleece: {
    nome: "Jaqueta Manfinity EMRG Fleece",
    imagem: "imagens/jaqueta-fleece.jpg",
    preco: "R$ 131,91",
    descricao: "Jaqueta branca de fleece com gola alta.",
    caracteristicas: ["Modelo: Manfinity EMRG Fleece", "Cor: branca"]
  },
  cr7: {
    nome: "Jaqueta Cristiano Ronaldo CR7",
    imagem: "imagens/jaqueta-cr7-azul.jpg",
    preco: "R$ 78,99",
    descricao: "Jaqueta azul-marinho com capuz CR7.",
    caracteristicas: ["Modelo: Cristiano Ronaldo CR7", "Cor: azul-marinho"]
  },
  lula: {
    nome: "Jaqueta Lula 13 PT 2026",
    imagem: "imagens/jaqueta-lula-vermelha.jpg",
    preco: "R$ 159,90",
    descricao: "Jaqueta vermelha com capuz e estampa branca.",
    caracteristicas: ["Modelo: Lula 13 PT 2026", "Cor: vermelha"]
  }
};

function carregarProduto() {
  let produto = produtos.emrg;

  if (window.location.hash === "#fleece") {
    produto = produtos.fleece;
  } else if (window.location.hash === "#cr7") {
    produto = produtos.cr7;
  } else if (window.location.hash === "#lula") {
    produto = produtos.lula;
  }

  document.getElementById("imagem-produto").src = produto.imagem;
  document.getElementById("imagem-produto").alt = produto.nome;
  document.getElementById("nome-produto").innerHTML = produto.nome;
  document.getElementById("preco-produto").innerHTML = produto.preco;
  document.getElementById("descricao-produto").innerHTML = produto.descricao;
  document.getElementById("caracteristicas-produto").innerHTML =
    "<li>" + produto.caracteristicas[0] + "</li>" +
    "<li>" + produto.caracteristicas[1] + "</li>";
}

carregarProduto();
window.onhashchange = carregarProduto;
