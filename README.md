# Koanzo

Pare. Pense. Aprenda.

Um feed de rolagem infinita. Todo dia o Gemini escreve de 6 a 8 cards. Os que passam em uma segunda checagem entram no ar sozinhos; os outros esperam a sua decisão.

## Configurar (uma vez)

1. Deixe este repositório **público** e com a branch principal chamada `main`.
2. Crie uma chave gratuita em https://aistudio.google.com/apikey.
3. Em **Settings > Secrets and variables > Actions > New repository secret**, use o nome `GEMINI_API_KEY` e cole a chave. Nunca coloque a chave em um arquivo.
4. Em **Settings > Pages > Source**, escolha **GitHub Actions**.
5. Em **Actions > Publicar**, toque em **Run workflow**. O link do feed aparece no fim da execução.
6. Em **Actions > Gerar cards**, toque em **Run workflow** para receber a primeira leva.

## No dia a dia

O robô roda às 8h17 e abre a issue **Cards de ...** na aba **Issues**.

1. Em **Para decidir**, marque **Aprovar** nos cards que devem entrar.
2. Em **Já no ar**, marque **Tirar do ar** se não gostar de algum.
3. Toque em **Close issue**. O que ficar sem marcar não muda nada.

## Como os fatos são controlados

A IA recebe o texto de um artigo da Wikipédia e só pode usar o que está nele. Uma segunda leitura, de preferência com outro modelo, procura a frase do artigo que comprova cada afirmação. O próprio robô confirma que essas frases e os números existem no artigo. O card só entra sozinho se tudo tiver apoio, se não houver problema apontado e se título e texto tiverem nota 8 ou mais.

Medicina, Humor e Motivação nunca entram sem aprovação. Isso reduz os erros, mas não elimina: a Wikipédia e a checagem também erram. Leia os publicados pelo menos uma vez por semana.

## Estatísticas

`site/medir.js` usa o Google Analytics do projeto Firebase `koanzo` e só carrega depois que a pessoa aceita. Ao contar algo novo, atualize também `site/privacidade/index.html`.

## Contas

`site/conta.js` cuida do login com Google ou e-mail (Firebase `koanzo`). Os dados ficam no Firestore, em `usuarios/{uid}`. As regras de acesso estão em `firestore.rules` e precisam ser coladas em **Firestore > Regras** sempre que mudarem.

## Mudar alguma coisa

- Quantidade, assuntos e nota mínima: o começo de `feed.py`.
- Horário: a linha `cron` em `.github/workflows/gerar.yml` (em UTC, três horas à frente de Brasília).
- Corrigir ou apagar um card: cada linha de `site/cards.json` é um card.

O GitHub pode desligar o agendamento de um repositório público após 60 dias sem atividade. Se isso acontecer, reative em **Actions**.
