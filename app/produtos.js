const produtos = {
  emrg: {
    nome: "Jaqueta Manfinity EMRG",
    imagem: "imagens/jaqueta-manfinity-emrg-atualizada.jpg",
    preco: "R$ 79,99",
    descricao: "Jaqueta preta e cinza com capuz, zíper e estampa branca.",
    caracteristicas: ["Cor: preto e cinza", "Modelo: Manfinity EMRG", "Material: não informado"],
    tamanhos: ["P", "M", "G", "GG"]
  },
  fleece: {
    nome: "Jaqueta Manfinity EMRG Fleece",
    imagem: "imagens/jaqueta-manfinity-fleece-atualizada.jpg",
    preco: "R$ 131,91",
    descricao: "Jaqueta de fleece branca com estampa preta de estrela, gola alta e zíper.",
    caracteristicas: ["Cor: branca", "Modelo: Manfinity EMRG Fleece", "Material: fleece"],
    tamanhos: ["P", "M", "G", "GG"]
  },
  cr7: {
    nome: "Moletom Cristiano Ronaldo CR7",
    imagem: "imagens/moletom-cristiano-ronaldo-cr7.jpg",
    preco: "R$ 78,99",
    descricao: "Moletom azul-marinho com capuz, bolso frontal e estampa CR7.",
    caracteristicas: ["Cor: azul-marinho", "Modelo: Cristiano Ronaldo CR7", "Material: moletom"],
    tamanhos: ["P", "M", "G", "GG"]
  },
  lula: {
    nome: "Moletom Lula 13 PT 2026",
    imagem: "imagens/moletom-lula-13-pt-2026.jpg",
    preco: "R$ 159,90",
    descricao: "Moletom vermelho com capuz, bolso frontal e estampa branca.",
    caracteristicas: ["Cor: vermelha", "Modelo: Lula 13 PT 2026", "Material: moletom"],
    tamanhos: ["P", "M", "G", "GG"]
  }
};

const id = new URLSearchParams(window.location.search).get("id");
const produto = produtos[id] || produtos.emrg;

document.getElementById("imagem-produto").src = produto.imagem;
document.getElementById("imagem-produto").alt = produto.nome;
document.getElementById("nome-produto").textContent = produto.nome;
document.getElementById("preco-produto").textContent = produto.preco;
document.getElementById("descricao-produto").textContent = produto.descricao;
document.getElementById("caracteristicas-produto").innerHTML = produto.caracteristicas
  .map(caracteristica => `<li>${caracteristica}</li>`)
  .join("");
document.title = `Legacy | ${produto.nome}`;

const tamanhos = document.getElementById("opcoes-tamanho");
produto.tamanhos.forEach((tamanho, indice) => {
  const botao = document.createElement("button");
  botao.type = "button";
  botao.className = "opcao-tamanho";
  botao.textContent = tamanho;
  if (indice === 0) botao.classList.add("selecionado");
  botao.addEventListener("click", () => {
    tamanhos.querySelectorAll("button").forEach(item => item.classList.remove("selecionado"));
    botao.classList.add("selecionado");
  });
  tamanhos.appendChild(botao);
});

