# Site do Pet Shop Amor Canino

## Rodar no computador

Instale o [Node.js](https://nodejs.org) 22.18 ou mais novo. Depois, na pasta do projeto:

```
npm install
npm run dev
```

Abra http://localhost:5173. Outros comandos: `npm test` (testes do agendamento), `npm run build` (gera o site final na pasta `dist`) e `npm run preview` (mostra o site final).

## Onde alterar cada coisa

| O que mudar | Arquivo |
| --- | --- |
| WhatsApp, Instagram, endereço, horários, avaliações, domínio | `src/config/empresa.ts` |
| Serviços (textos, fotos, mensagens) | `src/config/servicos.ts` |
| Fotos da galeria | `src/config/galeria.ts` |
| Créditos das fotos | `src/config/creditos.ts` |
| Cores e fontes | início de `src/index.css` |
| Logo | `public/logo.svg` e `public/favicon.svg` |

**Número do WhatsApp:** mude `whatsapp` (só números, com 55 e DDD) e `whatsappExibicao` (como aparece escrito).

**Horários:** preencha a lista `horarios`; há um modelo no próprio arquivo. Vazia, o site convida a consultar pelo WhatsApp.

**Avaliações:** copie para a lista `avaliacoes` somente avaliações reais do Google.

**Fotos:** coloque o `.jpg` em `fotos-originais/` e use o nome do arquivo, sem extensão, na configuração. Para trocar uma foto existente, substitua o arquivo mantendo o nome. O site cria as versões leves sozinho. Para trocar a foto do banner, substitua `cachorro-fachada.png` por outro PNG com fundo transparente. Remova de `creditos.ts` a linha de cada foto trocada e, quando a galeria for toda real, mude `fotosIlustrativas` para `false`. Peça autorização ao tutor antes de publicar a foto de um pet.

## Publicar na internet

1. Preencha `dominio` em `src/config/empresa.ts`, por exemplo `https://www.seudominio.com.br`. O sitemap e as tags do Google dependem disso.
2. Rode `npm run build`.
3. Em https://app.netlify.com/drop, arraste a pasta `dist`. O site entra no ar com um endereço provisório.
4. No painel da Netlify, conecte o domínio próprio em "Domain management".

Se o código estiver no GitHub, a Netlify e a Vercel publicam sozinhas a cada alteração (as configurações já estão no projeto).

Depois de publicar:

- Cadastre o site no [Google Search Console](https://search.google.com/search-console) e envie `sitemap.xml`.
- Coloque o endereço do site no Perfil da Empresa no Google, com nome, endereço e telefone iguais aos do site.

## Estrutura

```
fotos-originais/     fotos em tamanho original
public/              ícone, imagem de compartilhamento e regras de segurança
scripts/             otimização de fotos e geração das páginas, sitemap e robots
src/config/          informações editáveis
src/components/      seções e peças reutilizáveis
src/pages/           início, serviço, privacidade e página não encontrada
src/lib/             agendamento (validação e mensagem), links e SEO
tests/               testes do agendamento
```

Tecnologias: React, Vite, TypeScript, Tailwind CSS e Lucide Icons. Não há servidor nem banco de dados: o formulário monta a mensagem no aparelho do cliente e abre o WhatsApp.
