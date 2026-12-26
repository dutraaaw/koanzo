# Koanzo

Pare. Pense. Aprenda.

Um feed de rolagem infinita. Toda segunda, o Gemini escreve até 20 rascunhos, e só entram no ar os que você aprovar.

## Configurar (uma vez)

1. Deixe este repositório **público** e com a branch principal chamada `main`.
2. Crie uma chave gratuita em https://aistudio.google.com/apikey.
3. Em **Settings > Secrets and variables > Actions > New repository secret**, use o nome `GEMINI_API_KEY` e cole a chave. Nunca coloque a chave em um arquivo.
4. Em **Settings > Pages > Source**, escolha **GitHub Actions**.
5. Em **Actions > Publicar**, toque em **Run workflow**. O link do feed aparece no fim da execução.
6. Em **Actions > Gerar rascunhos**, toque em **Run workflow** para receber a primeira leva.

## Toda semana

1. Abra a issue **Rascunhos de ...** na aba **Issues**.
2. Confira a fonte e marque a caixa de cada card aprovado.
3. Toque em **Close issue**. Os marcados entram no feed em alguns minutos.

## Como os fatos são controlados

A IA recebe o texto de um artigo da Wikipédia e só pode usar o que está nele. Ela precisa copiar a frase que comprova o título, e o robô descarta o card se essa frase não existir no artigo. Isso reduz os erros, mas não elimina: a Wikipédia também erra, e a revisão continua sendo sua, principalmente em Medicina.

## Estatísticas

`site/medir.js` usa o Google Analytics do projeto Firebase `koanzo` e só carrega depois que a pessoa aceita. Ao contar algo novo, atualize também `site/privacidade/index.html`.

## Contas

`site/conta.js` cuida do login com Google ou e-mail (Firebase `koanzo`). Os dados ficam no Firestore, em `usuarios/{uid}`. As regras de acesso estão em `firestore.rules` e precisam ser coladas em **Firestore > Regras** sempre que mudarem.

## Mudar alguma coisa

- Quantidade e assuntos: o começo de `feed.py`.
- Dia e horário: a linha `cron` em `.github/workflows/gerar.yml` (em UTC, três horas à frente de Brasília).
- Corrigir ou apagar um card: cada linha de `site/cards.json` é um card.

O GitHub pode desligar o agendamento de um repositório público após 60 dias sem atividade. Se isso acontecer, reative em **Actions**.
