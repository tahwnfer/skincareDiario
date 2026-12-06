# Linktree de afiliados ✿

Tudo que você personaliza fica em **`src/config.ts`**:
1. `brand` → nome, frase e foto (coloque a imagem em `public/` e escreva `"/logo.png"`)
2. `site` → nome e link do seu site
3. `socials` → suas redes sociais
4. `sections` → as 3 seções de produtos (cole seu link de afiliado em `url`; foto do produto opcional em `public/produtos/`)

## Rodar
    npm install
    npm run dev       # ver no navegador
    npm run build     # gera a pasta dist/ para publicar (Netlify, Vercel, GitHub Pages)
