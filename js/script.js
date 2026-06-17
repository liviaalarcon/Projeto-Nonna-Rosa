const paninos = [
  {
    nome: "Mortadela",
    preco: "R$ 60,00",
    imagem: "img/mortadela.png",
    descricao:
      "Molho pesto com pistache, mortadela italiana, rúcula, azeite e parmesão.",
  },
  {
    nome: "Pernil",
    preco: "R$ 66,00",
    imagem: "img/pernil.png",
    descricao:
      "Creme de ricota, pesto de azeitonas verdes, tomate e pernil desfiado.",
  },
  {
    nome: "Lombinho",
    preco: "R$ 62,00",
    imagem: "img/lombinho.png",
    descricao: "Creme de ricota, picles de pepino, muçarela e lombinho.",
  },
  {
    nome: "Stracciatella",
    preco: "R$ 68,00",
    imagem: "img/stracciatella.png",
    descricao: "Burrata, tomate seco, pesto, rúcula e parmesão.",
  },
];

let indice = 0;

function atualizarPanino() {
  document.getElementById("imgPanino").src = paninos[indice].imagem;

  document.getElementById("nomePanino").textContent = paninos[indice].nome;

  document.getElementById("descPanino").textContent = paninos[indice].descricao;

  document.getElementById("precoPanino").textContent = paninos[indice].preco;
}

function proximo() {
  indice++;

  if (indice >= paninos.length) {
    indice = 0;
  }

  atualizarPanino();
}

function anterior() {
  indice--;

  if (indice < 0) {
    indice = paninos.length - 1;
  }

  atualizarPanino();
}

function proximo(id) {
  const elemento = document.getElementById(id);

  if (elemento) {
    elemento.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }
}
