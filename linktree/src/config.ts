// ✿ ARQUIVO PRINCIPAL: é só aqui que você edita seus dados e links. ✿

export type Product = {
  name: string;
  description?: string;
  price?: string;   // ex: "R$ 49,90" (opcional)
  url: string;      // seu link de afiliado
  image?: string;   // ex: "/produtos/mascara1.jpg" (coloque a foto na pasta public/produtos)
  emoji?: string;   // usado quando não há imagem
};
export type Section = { title: string; subtitle?: string; emoji: string; products: Product[] };
export type Social = { label: string; handle: string; url: string; type: "instagram" | "facebook" | "tiktok" | "youtube" | "site" };

export const config = {
  // 1) Sua marca
  brand: {
    name: "Skincare diário",           // ← troque aqui
    tagline: "Skincare e beleza com carinho",  // ← frase curta
    photo: "../public/skincare.jpeg",                                 // ← ex: "/logo.png" (coloque o arquivo na pasta public/). Vazio = mostra a inicial do nome
  },

  // 2) Seu site (deixe url vazia "" para esconder)
  site: { label: "meusite.com.br", url: "https://meli.la/2ZHG1AR" },

  // 3) Suas redes sociais (apague as que não usar)
  socials: [
    { label: "Facebook", handle: "Sua página", url: "https://www.facebook.com/share/1E9V6wRqN7/", type: "facebook" },
    
  ] as Social[],

  // 4) Suas 3 seções de produtos. Troque os textos e cole seus links de afiliado em "url".
  sections: [
    {
      title: "Máscaras faciais", subtitle: "Pausa de cuidado para a sua pele", emoji: "🌸",
      products: [
        { name: "Máscara hidratante", description: "Limpa e suaviza sem ressecar", url: "https://meli.la/2LhH5BU", emoji: "🌸" },

        { name: "Kit Hidratação E Proteção", description: "Hidratação profunda ",  url: "https://meli.la/1P2543E", emoji: "💧" },

        { name: "Máscara iluminadora de vitamina C", description: "Pele com mais viço", url: "https://meli.la/1jPMN9X", emoji: "🍊" },
      ],
    },
    {
      title: "Rotina de skincare", subtitle: "Do básico ao ritual completo", emoji: "🧴",
      products: [
        { name: "Sabonete facial suave", description: "Para começar o dia", url: "https://meli.la/2RFWueF", emoji: "🫧" },

        { name: "Sérum de vitamina C", description: "Antioxidante para o dia", url: "https://meli.la/2UeMzew", emoji: "✨" },

        { name: "Protetor solar facial", description: "O passo que não pode faltar", url: "https://meli.la/1VAti2o", emoji: "☀️" },
      ],
    },
    {
      title: "Mimos e acessórios", subtitle: "Pequenos detalhes que fazem diferença", emoji: "🎀",
      products: [
        { name: "Faixa de cabelo para skincare", description: "Mantém o cabelo longe do rosto", url: "https://meli.la/1pj9pcY", emoji: "🎀" },

        { name: "Massageador Facial Led Anti Rugas Lift Fototerapia ", description: "Massagem relaxante", url: "https://meli.la/1pN4Roo", emoji: "💎" },

        { name: "Necessaire ", description: "Leve sua rotina para onde for", url: "https://meli.la/1xWdpvF", emoji: "👝" },
      ],
    },
  ] as Section[],

  // 5) Aviso de afiliado (recomendado)
  disclosure: "Alguns links são de afiliado: se você comprar por eles, eu posso receber uma pequena comissão, sem custo extra para você.",
};
