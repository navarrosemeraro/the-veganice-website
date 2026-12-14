export interface Produto {
  id: string;
  nome: string;
  descricao: string;
  imagem: string;
  categoriaNome: string;
  categoriaSlug: string;
}

export const doces:Produto[] = [
  {
    id: "docinhos-encomenda",
    nome: "Caixa de Docinhos Sortidos",
    descricao: "Seleção artesanal de brigadeiros e docinhos 100% vegetais em caixa para festas e eventos.",
    imagem: "/doces/doces/Docinhos.webp",
    categoriaNome: "Doces",
    categoriaSlug: "outros"
  },
  {
    id: "mini-brownies",
    nome: "Caixa de Mini Brownies",
    descricao: "Quadradinhos úmidos e intensos de brownie de chocolate 100% vegetal em caixa para compartilhar ou presentear.",
    imagem: "/doces/doces/Mini Brownies.webp",
    categoriaNome: "Doces",
    categoriaSlug: "outros"
  },
  {
    id: "mini-cookies",
    nome: "Caixa de Mini Cookies",
    descricao: "Porção generosa de mini cookies artesanais crocantes com gotas de chocolate em caixa especial.",
    imagem: "/doces/doces/Mini Cookies.webp",
    categoriaNome: "Doces",
    categoriaSlug: "outros"
  },
  {
    id: "pave-torta-alema",
    nome: "Pavê Torta Alemã",
    descricao: "Camadas cremosas de creme artesanal e biscoito finalizadas com cobertura rica de ganache de chocolate.",
    imagem: "/doces/doces/Pavê Torta Alemã.webp",
    categoriaNome: "Doces",
    categoriaSlug: "outros"
  },
  {
    id: "pave-torta-crocante",
    nome: "Pavê Torta Crocante",
    descricao: "Sobremesa em camadas de creme aveludado, calda de caramelo e praliné crocante de castanhas.",
    imagem: "/doces/doces/Pavê Torta Crocante.webp",
    categoriaNome: "Doces",
    categoriaSlug: "outros"
  },
  {
    id: "torta-cookie-12cm",
    nome: "Torta Cookie (12cm)",
    descricao: "Torta inteira de massa de cookie artesanal com gotas de chocolate e recheio cremoso intenso de chocolate.",
    imagem: "/doces/doces/Torta Cookie 12cm.webp",
    categoriaNome: "Doces",
    categoriaSlug: "outros"
  }
];