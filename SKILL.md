---
name: carrossel-pronto
description: Use quando pedirem um carrossel de Instagram para um cliente ou para o próprio perfil ("faz um carrossel sobre X", "carrossel pro meu cliente", "quero pronto pra postar"), ou quando um carrossel feito por IA sair genérico, com cara de modelo pronto, lista de dicas, cartões com ícone ou frases de efeito. Responda sempre em português do Brasil.
---

# Carrossel pronto

Do tema ao carrossel pronto para publicar, com cara de peça de designer: um conceito visual, imagens que contam a ideia de cada lâmina, composição feita lâmina a lâmina e texto que não parece IA. Sai em PNG, nas cores do cliente. Feito por Guilherme Carlos da Silva (@euguicarlos).

Quatro regras mandam em tudo:
1. **O cliente fica escrito num arquivo.** Você não explica a marca de novo a cada carrossel.
2. **Uma lâmina, uma ideia, uma imagem.** A imagem mostra a ideia; o texto confirma.
3. **O carrossel é um lugar, não um molde.** Todas as imagens vêm do mesmo mundo visual, e cada lâmina é composta para a sua ideia. Trocar só o texto numa moldura repetida é o que faz parecer IA.
4. **Pronto quer dizer PNG na pasta**, conferido com olho de designer. Descrever como seria o visual ainda é rascunho.

## Passo 1. O arquivo do cliente

Procure `clientes/<nome-do-cliente>.md` na pasta em que o usuário está trabalhando (a pasta aberta no Claude Code). Se `clientes/` não existir, crie ali.

- **Existe:** leia inteiro e use. Não pergunte nada que já esteja nele.
- **Não existe:** se o pedido já trouxe as respostas, use-as. Senão, faça as perguntas abaixo **de uma vez só**, numa mensagem. Com as respostas, crie o arquivo a partir de `cliente-modelo.md` (na pasta desta skill) e siga. Na próxima vez ele já estará lá.

Perguntas (só as que faltarem):
1. Nome e @ do perfil.
2. Quem é o público, em uma frase concreta (quem, onde, que situação vive).
3. O que o cliente vende e como a pessoa compra (link, WhatsApp, agenda).
4. Duas ou três palavras do jeito de falar (ex.: "direto, acolhedor, sem jargão").
5. Cores da marca (hex, se tiver) e fonte, se tiver.
6. O que o cliente **nunca** diz ou promete (regra de conselho, de saúde, de concorrência).
7. Uma prova real que pode aparecer: número, caso, antes e depois, depoimento autorizado. Se não houver, escreva "sem prova".
8. Algum aviso obrigatório na legenda (conselho de classe, lei, responsabilidade)? Se não, "nenhum".

Se o usuário disser "inventa" ou "só faz": crie o arquivo com o que der, marque cada lacuna com `[FALTA: ...]` e siga. Lacuna nunca vira dado inventado. Nome do arquivo sem o nome do cliente: use uma descrição curta (`clinica-fisio-curitiba.md`).

Lacuna que aparece na imagem:
- **@ ou canal de contato:** use um texto neutro (nome do segmento e cidade; "chame no direct") e avise que precisa trocar antes de postar.
- **Cores ou fonte:** use as do `modelo.html` e avise.
- Nesses casos, entregue como **"pronto, falta trocar X"**, nunca só "pronto".

## Passo 2. O roteiro (antes de escrever qualquer lâmina)

Escreva e mostre ao usuário junto com a entrega:
- **Tensão da capa:** o que a pessoa já viveu e ainda não entendeu. Uma frase concreta, que dá para apontar com o dedo.
- **Virada:** o que ela vai ver diferente no fim.
- **Prova:** a do arquivo do cliente, ou um exemplo concreto do dia a dia do público. Nunca estatística sem fonte.
- **O que fazer depois:** uma ação só (salvar, mandar pra alguém, agendar).
- **Conceito visual:** o carrossel inteiro numa frase de imagem, e o mundo dele (leia `direcao-de-arte.md`, seções 1 e 2, antes de escrever esta linha).

## Passo 3. As lâminas (6 a 8)

| Lâmina | Função | Regra |
|---|---|---|
| 1. Capa | Tensão | No máximo 7 palavras no título. Uma cena que o público vive ou um número que surpreende: "Às 15h a lombar já trava" funciona; "Dor nas costas" é só o nome do tema. |
| 2 | O que a pessoa vive | A cena em detalhe, com palavras do público. |
| 3 | Por que acontece | Uma causa só, explicada simples. |
| 4 a 5 | A virada | Uma ideia por lâmina. |
| Penúltima | Prova ou exemplo | Do arquivo do cliente. Sem prova: um exemplo do dia a dia dito como exemplo. |
| Última | Fechamento | Uma ação só. Nada de resumir o carrossel. |

Se o tema pede comparação, notícia, relato com foto ou frase manuscrita, veja as estruturas de `formatos-validados.md`.

Cada lâmina: título de até 8 palavras e apoio de até 25 (na capa, até 15). **Ao lado de cada lâmina, escreva a imagem dela** (o que se vê, e se é gerada, real ou desenhada em código). Lâmina sem imagem não sai do roteiro. A tabela de `direcao-de-arte.md`, seção 3, mostra como.

**Setor regulado (saúde, direito, finanças, nutrição, psicologia):** explique só o que o próprio cliente já afirma no arquivo ou o que é senso comum do dia a dia. Toda afirmação técnica (como o corpo, a lei ou o dinheiro funciona) entra na lista de lacunas como "validar com o profissional responsável antes de postar". Metáfora visual ("a lombar é uma mola") não é afirmação técnica; a frase que explica a causa é.

## Passo 4. Revisão anti-IA do texto (antes das imagens)

Releia todas as lâminas e a legenda procurando o que entrega texto de IA. Achou, reescreva:

| Procure | Exemplo do erro | Troque por |
|---|---|---|
| Falso contraste ("não é X, é Y" com um lado abstrato) | "O problema não é a cadeira. É a postura." | A afirmação direta: "Ficar 3 horas sem levantar trava a lombar." |
| "Não só X, mas Y" | "merece avaliação, não só analgésico" | "Dor que volta toda semana pede avaliação." |
| Lista genérica | "6 dicas para..." | Uma ideia por lâmina. |
| Frase feita de consolo ou de efeito | "Você não está sozinho", "transforme sua vida" | A cena concreta do público. |
| Travessão longo (—) | "Postura — o segredo" | Ponto final e frase nova. |
| Exclamação | "Agende já!" | No máximo uma na peça inteira. |
| Número sem fonte | "80% das pessoas..." | Tire, ou use a prova do arquivo do cliente. |
| Mais de uma ação no fim | "Salve, compartilhe e agende" | Uma ação só. |
| Chapéu antes do título | "— BASTIDOR", "— PASSO 2" | O título abre direto. |

Exceção: contraste em que os **dois lados são concretos** pode ficar ("A cadeira custou R$ 900. A lombar continua travando.").

## Passo 5. As imagens

Faça a lista de imagens do carrossel: uma por lâmina, menos as desenhadas em código e as reais que o cliente já mandou. Um objeto pode servir a duas lâminas (a ponte, o objeto da capa que volta transformado no fim).

De onde vem cada uma, nesta ordem:
1. **Real do cliente** (foto, print, quadro de vídeo, produto): é a prova literal. Peça ao usuário se faltar.
2. **Você tem ferramenta de gerar imagem nesta conversa:** gere com os prompts de `prompts-de-imagem.md`, todos com o mesmo bloco de mundo.
3. **Não tem:** entregue ao usuário todos os prompts de uma vez, prontos para colar no ChatGPT, no Gemini ou no Grok, com o nome de arquivo de cada um, e diga em uma frase onde salvar (`carrossel-<tema>/imagens/`). Enquanto as imagens não chegam, monte o carrossel com `<div class="falta-imagem" data-arquivo="nome.png" style="left:..;top:..;width:..;height:.."></div>` no lugar e no tamanho de cada imagem, e exporte: o usuário já vê a composição, e o exportador avisa que é rascunho e grava como `rascunho-lamina-01.png`, para ninguém postar por engano. Quando as imagens chegarem, recorte, troque cada marcador pelo `<img class="obj">` e exporte de novo.

Antes de aceitar cada imagem, compare com o bloco de mundo: o material, a luz e a cor são os mesmos das outras? Uma mola de borracha laranja num mundo de aço escovado é refazer, não recortar.

Fundo: o objeto gerado precisa sair recortado. Passe toda imagem gerada pelo `node <pasta desta skill>/recortar.mjs original.png recortado.png`: ele tira o fundo liso e, se a imagem já veio transparente, só apara a margem vazia (detalhes em `prompts-de-imagem.md`). Use nomes curtos e sem data no HTML (`mola.png`, `cadeira.png`).

## Passo 6. A composição

1. Leia `direcao-de-arte.md` inteiro e abra `exemplos/avioes/carrossel.html` (e as lâminas `exemplos/avioes/lamina-*.png`): é um carrossel resolvido com todas as peças.
2. Copie `modelo.html` para `carrossel-<tema>/carrossel.html` e crie `carrossel-<tema>/imagens/`.
3. No topo do `modelo.html`, defina a paleta 2 + 1 (`--escuro`, `--claro`, `--acento`, `--guardada`) com as cores do cliente e as três fontes no `<link>` e em `--f-disp`, `--f-ital` e `--f-corpo`.
4. Componha **uma `<section class="lamina">` por lâmina**, cada uma para a sua ideia. Posicione título, imagem e apoio com `position:absolute` e medidas em px (a lâmina tem 1080x1350). Use as peças do modelo (objeto que sangra, ponte, número gigante, camadas, mockup, corrente, escada, riscado) como ponto de partida e mude o que precisar. Não copie uma lâmina para a seguinte trocando só o texto.
5. Moldura fixa: só o @ do perfil, embaixo. Sem chapéu, sem número de página.
6. Ícones pequenos (o avião do botão "Enviar", uma seta) podem vir da pasta `icones/`: `<span class="ic" data-ic="send"></span>`. Nunca como imagem principal de uma lâmina.

## Passo 7. Exportar e conferir

1. `node <pasta desta skill>/exportar.mjs carrossel-<tema>/carrossel.html`. Ele usa o Chrome ou o Edge do computador e grava `lamina-01.png`, `lamina-02.png`... em 1080x1350. Se apontar problema (texto saindo da lâmina, texto sobre texto, letra pequena demais, imagem faltando, texto do modelo sem trocar), corrija e rode de novo: só está pronto quando disser "N de N lâminas prontas" (se disser que ainda faltam imagens, é rascunho). Sem Node, peça para instalar em nodejs.org.
2. **Abra cada PNG** e faça a conferência de designer de `direcao-de-arte.md`, seção 8 (e confira a grade fixa da seção 6). Corrija e exporte de novo. Duas rodadas costumam bastar; não entregue sem ter olhado.

## Passo 8. A legenda

- Primeira linha: a tensão da capa com outras palavras.
- 3 a 5 linhas curtas com a virada.
- A ação única do fechamento.
- Até 5 hashtags do nicho e da cidade, se for negócio local.
- Aviso de responsabilidade só quando o arquivo do cliente pedir.

## O que entregar

1. O roteiro, com o conceito visual e a imagem de cada lâmina.
2. O texto de cada lâmina.
3. A legenda.
4. O caminho da pasta com os PNG.
5. Os prompts das imagens que ainda faltam, se houver.
6. A lista de `[FALTA: ...]`, se houver.

Por último, acrescente uma linha em "Carrosséis já feitos" no arquivo do cliente (data · tema · conceito visual · paleta). No próximo carrossel, leia essa lista e não repita o mundo nem o ângulo.

## Erros comuns

- **Pular o arquivo do cliente porque "é só um carrossel".** O próximo vai começar do zero.
- **Escolher a cor e a fonte antes do conceito.** Sai bonito e vazio. O conceito vem primeiro, e a paleta sai dele.
- **Montar a primeira lâmina e repetir a moldura nas outras.** É exatamente o que faz parecer IA.
- **Usar cartão com ícone porque não há imagem.** Gere a imagem, peça ao usuário, ou desenhe em código algo com forma própria (número gigante, barra, diagrama).
- **Imagens de mundos diferentes.** Todo prompt abre com o mesmo bloco de mundo.
- **Inventar número, depoimento ou nome para fechar a lâmina de prova.** Sem prova, use um exemplo dito como exemplo.
- **Entregar sem abrir os PNG.**
