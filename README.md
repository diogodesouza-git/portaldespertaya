# Portal DespertAya

Site do DespertAya, de Diogo de Souza: autoconhecimento, desenvolvimento humano, o Portal Heyoka e os livros do autor.

É um site estático em HTML, CSS e JavaScript puros, sem etapa de build.

## Estrutura

| Caminho | O que é |
|---|---|
| `index.html` | Página inicial: apresentação, Portal Heyoka, Desenvolvimento Humano e Livros |
| `heyoka/heyoka.html` | Página Caminhos de Heyoka, com o Espelho Heyoka interativo |
| `blog/index.html` | Lista de posts do blog |
| `blog/posts/` | Um arquivo por post |
| `blog/_modelo.html` e `blog/_instrucoes.md` | Modelo de post e regras seguidas pelo agendado diário |
| `css/` | Estilos, um arquivo por parte da página (`index.css` importa todos) |
| `js/main.js` | Menu do celular, entrada suave das seções e Espelho Heyoka |
| `assets/web/` | Imagens leves, usadas pelo site |
| `assets/` (demais) | Imagens originais, em alta resolução |

## Blog diário

Um agendado do Claude Code escreve e publica um post por dia, por volta das 8h de Brasília, no branch `opoderdoclaudecode`. Para mudar temas ou tom, edite `blog/_instrucoes.md`. Para pausar ou rodar na hora, use `claude.ai/code/routines`. Para tirar um post do ar, apague o arquivo dele e o cartão em `blog/index.html`.

## Como ver

Abra `index.html` no navegador. Para testar como em produção, sirva a pasta com qualquer servidor estático.

## Pendências de conteúdo

Procure por `RASCUNHO` e `A CONFERIR` no código:

- Textos da página Caminhos de Heyoka e as provocações do Espelho (em `js/main.js`)
- Descrição do livro Heyoka e textos dos seis cartões de Desenvolvimento Humano
- Links de compra dos livros 2 e 3, que hoje repetem o link do livro 1
