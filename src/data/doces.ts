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
    id: "churros",
    nome: "Churros com Brigadeiro",
    descricao: "Churros artesanais crocantes acompanhados de brigadeiro cremoso 100% vegetal para mergulhar.",
    imagem: "/doces/doces/churros.JPG",
    categoriaNome: "Doces",
    categoriaSlug: "outros"
  },
  {
    id: "cumbuca-crocante",
    nome: "Torta Crocante na Cumbuca",
    descricao: "Camadas de creme artesanal aveludado finalizadas com calda e castanhas crocantes na cumbuca.",
    imagem: "/doces/doces/cumbuca.JPG",
    categoriaNome: "Doces",
    categoriaSlug: "outros"
  },
  {
    id: "torta-cookie",
    nome: "Torta Cookie",
    descricao: "Torta de massa de cookie artesanal com gotas de chocolate e recheio cremoso.",
    imagem: "/doces/doces/tortaCookie.JPG",
    categoriaNome: "Doces",
    categoriaSlug: "outros"
  },
  {
    id: "barra-caramelo-chocolate",
    nome: "Barra de Caramelo com Chocolate",
    descricao: "Base amanteigada vegetal com camada generosa de caramelo cremoso e cobertura de chocolate.",
    imagem: "/doces/doces/naosei.JPG",
    categoriaNome: "Doces",
    categoriaSlug: "outros"
  },
  {
    id: "creme-morango",
    nome: "Creme de Morango na Cumbuca",
    descricao: "Sobremesa leve de creme vegetal aerado finalizada com morango fresco na cumbuca.",
    imagem: "/doces/doces/creme_morango.JPG",
    categoriaNome: "Doces",
    categoriaSlug: "outros"
  },
  {
    id: "palha-italiana",
    nome: "Palha Italiana",
    descricao: "Quadradinhos de brigadeiro intenso 100% vegetal com pedaços crocantes de biscoito.",
    imagem: "/doces/doces/palha_italiana.JPG",
    categoriaNome: "Doces",
    categoriaSlug: "outros"
  },
  {
    id: "pao-de-mel",
    nome: "Pão de Mel Vegano",
    descricao: "Massa fofinha e aromática com especiarias, recheada e banhada em chocolate meio amargo.",
    imagem: "/doces/doces/paoDeMel.JPG",
    categoriaNome: "Doces",
    categoriaSlug: "outros"
  },
  {
    id: "pudim",
    nome: "Pudim Vegano",
    descricao: "Pudim cremoso sem ingredientes de origem animal servido com calda artesanal de caramelo.",
    imagem: "/doces/doces/pudim.JPG",
    categoriaNome: "Doces",
    categoriaSlug: "outros"
  },
  {
    id: "biscoito-cookie",
    nome: "Cookies Artesanais",
    descricao: "Cookies crocantes por fora e macios por dentro com gotas generosas de chocolate.",
    imagem: "/doces/doces/biscoito.JPG",
    categoriaNome: "Doces",
    categoriaSlug: "outros"
  },
  {
    id: "cumbuca-limao",
    nome: "Torta de Limão na Cumbuca",
    descricao: "Creme cítrico e refrescante de limão sobre base crocante servido na cumbuca.",
    imagem: "/doces/doces/cumbuca2.JPG",
    categoriaNome: "Doces",
    categoriaSlug: "outros"
  },
  {
    id: "cumbuca-alema",
    nome: "Torta Alemã na Cumbuca",
    descricao: "Camadas de creme suave e biscoito finalizadas com ganache de chocolate na cumbuca.",
    imagem: "/doces/doces/cumbuca3.JPG",
    categoriaNome: "Doces",
    categoriaSlug: "outros"
  },
  {
    id: "brownie-nozes",
    nome: "Brownie de Chocolate com Nozes",
    descricao: "Brownie úmido e intenso de chocolate 100% vegetal com pedaços crocantes de nozes.",
    imagem: "/doces/doces/naosei2.JPG",
    categoriaNome: "Doces",
    categoriaSlug: "outros"
  },
  {
    id: "chocotone-natal",
    nome: "Chocotone de Doce de Leite",
    descricao: "Gostoso demaise",
    imagem: "/doces/doces/ChocotonesNatal.JPG",
    categoriaNome: "Natal",
    categoriaSlug: "sazonais"
  },
  {
    id: "ovo-pascoa",
    nome: "Ovo De Páscoa",
    descricao: "Gostoso demaise",
    imagem: "/doces/doces/OvosDePáscoa.JPG",
    categoriaNome: "Páscoa",
    categoriaSlug: "sazonais"
  }
];