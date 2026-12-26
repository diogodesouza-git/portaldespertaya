# Como publicar o post do dia

Estas regras são seguidas pelo agendado diário do Claude Code. O branch publicado no site é `opoderdoclaudecode`.

## 1. Preparar

1. Trabalhe no branch `opoderdoclaudecode`, atualizado com o `origin`.
2. Descubra a data de hoje em Brasília: `TZ=America/Sao_Paulo date +%F`.
3. Se já existir `blog/posts/<data de hoje>-*.html`, **encerre sem mudar nada**. É um post por dia.

## 2. Escolher o tema

Siga o rodízio abaixo a partir do tema do cartão mais recente em `blog/index.html`. Sem posts, comece pelo primeiro.

1. Autoinvestigação (a importância do self-inquiry)
2. Autoconhecimento e Emoções
3. Heyoka
4. Empatas e Sensibilidade
5. Leis Sentimentais

Leia os títulos e resumos já publicados, e por inteiro os últimos posts do mesmo tema. Busque um ângulo novo: uma situação concreta do dia a dia, uma pergunta específica, uma contradição. Para o tom e o vocabulário, leia `index.html` e `heyoka/heyoka.html`.

## 3. Escrever

- De 500 a 800 palavras, em português do Brasil, com dois a quatro intertítulos.
- Tom reflexivo, direto e acolhedor; no tema Heyoka, também provocador e bem-humorado. Evite clichês de autoajuda e frases vazias.
- Termine com uma única pergunta de autoinvestigação, no campo próprio do modelo.
- Quem assina é o Portal DespertAya. Não escreva como se fosse o Diogo de Souza, nem invente experiências, falas, opiniões ou trechos dos livros dele. Sobre os livros, use só o que está no site.
- Não invente citações, estudos, números ou relatos reais. Exemplos devem ser claramente hipotéticos.
- Não prometa cura nem dê orientação médica ou psicológica. Se o assunto tocar sofrimento intenso, sugira buscar ajuda profissional.
- Trate a tradição Lakota com respeito, sem afirmar falar por ela nem inventar costumes.
- Cite um livro somente quando combinar com o texto, com link para `../../index.html#book1` (As Leis Sentimentais do Universo), `#book2` (O Despertar dos Empatas) ou `#book3` (Heyoka).

## 4. Montar

1. Copie `blog/_modelo.html` para `blog/posts/AAAA-MM-DD-titulo-curto.html` (minúsculas, sem acentos, palavras separadas por hífen).
2. Troque todos os campos `{{...}}`, inclusive os repetidos:
   - `{{TITULO}}`: até 70 caracteres
   - `{{DESCRICAO}}`: uma frase de até 155 caracteres, sem aspas duplas
   - `{{TEMA}}`: Autoinvestigação, Autoconhecimento e Emoções, Heyoka, Empatas e Sensibilidade ou Leis Sentimentais
   - `{{DATA_ISO}}`: `2026-01-31`; `{{DATA_POR_EXTENSO}}`: `31 de janeiro de 2026`
   - `{{TEXTO}}`: parágrafos em `<p>` e intertítulos em `<h2>`
   - `{{PERGUNTA}}`: a pergunta final
3. Em `blog/index.html`, insira o cartão logo **abaixo** da linha `<!-- NOVOS POSTS AQUI -->`, sem remover essa linha:

```html
          <li class="card">
            <span class="eyebrow">TEMA</span>
            <h2><a href="posts/ARQUIVO.html">TÍTULO</a></h2>
            <p class="post-meta"><time datetime="AAAA-MM-DD">DATA POR EXTENSO</time></p>
            <p>DESCRIÇÃO</p>
          </li>
```

## 5. Conferir e publicar

1. Confirme que não sobrou `{{` no post, que o link do cartão aponta para o arquivo criado e que o marcador continua na lista.
2. Confirme com `git status` que só mudaram o novo arquivo em `blog/posts/` e `blog/index.html`. Não altere mais nada.
3. Faça um commit `blog: TÍTULO` e envie com `git push origin HEAD:opoderdoclaudecode`. Nunca use push forçado e não abra pull request.
4. Se o push falhar, atualize com `git pull --rebase origin opoderdoclaudecode`, confira de novo a regra de um post por dia e tente mais uma vez. Se falhar outra vez, pare e relate o erro.
