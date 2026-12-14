export interface Produto {
  id: string;
  nome: string;
  descricao: string;
  imagem: string;
  categoriaNome: string;
  categoriaSlug: string;
}

export const sazonais:Produto[] = [
    {
        id: "chocotone-natal",
        nome: "Chocotone de Doce de Leite",
        descricao: "Gostoso demaise",
        imagem: "/doces/sazonais/ChocotonesNatal.webp",
        categoriaNome: "Cardápio de Natal",
        categoriaSlug: "sazonais"
    },
    {
        id: "ovo-pascoa",
        nome: "Ovo De Páscoa",
        descricao: "Gostoso demaise",
        imagem: "/doces/sazonais/OvosDePascoa.webp",
        categoriaNome: "Cardápio de Páscoa",
        categoriaSlug: "sazonais"
    },
    {
        id: "arte-bento",
        nome: "Arte no Bentô",
        descricao: "Decore o seu bolo da forma que você quiser!",
        imagem: "/doces/sazonais/arte-bento-copia.webp",
        categoriaNome: "Arte no Bentô",
        categoriaSlug: "sazonais"
    }

];