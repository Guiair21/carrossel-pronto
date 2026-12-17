---
name: carrossel-pronto
description: Use quando pedirem um carrossel de Instagram para um cliente ou para o próprio perfil ("faz um carrossel sobre X", "carrossel pro meu cliente", "quero pronto pra postar"), ou quando um carrossel feito por IA sair genérico, em lista de dicas ou com frases de efeito. Responda sempre em português do Brasil.
---

# Carrossel pronto

Do tema ao carrossel pronto para publicar: texto que não parece IA e as lâminas em PNG, nas cores do cliente. Feito por Guilherme Carlos da Silva (@euguicarlos).

Três regras mandam em tudo:
1. **O cliente fica escrito num arquivo.** Você não explica a marca de novo a cada carrossel.
2. **Uma lâmina, uma ideia.** Nada de "6 dicas" amontoadas.
3. **Pronto quer dizer PNG na pasta.** Descrever como seria o visual ainda é rascunho.

## Passo 1. O arquivo do cliente

Procure `clientes/<nome-do-cliente>.md` na pasta atual.

- **Existe:** leia inteiro e use. Não pergunte nada que já esteja nele.
- **Não existe:** faça as perguntas abaixo **de uma vez só**, numa mensagem. Com as respostas, crie o arquivo a partir de `cliente-modelo.md` (na pasta desta skill) e siga. Na próxima vez ele já estará lá.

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

Escreva em 4 linhas e mostre ao usuário junto com a entrega:
- **Tensão da capa:** o que a pessoa já viveu e ainda não entendeu. Uma frase concreta, que dá para apontar com o dedo.
- **Virada:** o que ela vai ver diferente no fim.
- **Prova:** a do arquivo do cliente, ou um exemplo concreto do dia a dia do público. Nunca estatística sem fonte.
- **O que fazer depois:** uma ação só (salvar, mandar pra alguém, agendar).

## Passo 3. As lâminas (6 a 8)

| Lâmina | Função | Regra |
|---|---|---|
| 1. Capa | Tensão | No máximo 7 palavras no título. Descreva uma cena que o público vive: "Às 15h a lombar já trava" funciona; "Dor nas costas" é só o nome do tema. |
| 2 | O que a pessoa vive | A cena em detalhe, com palavras do público. |
| 3 | Por que acontece | Uma causa só, explicada simples. Se ela aparece em lugares diferentes do dia, mostre 2 ou 4. |
| 4 a 5 | A virada | Uma ideia por lâmina. Se forem passos, no máximo 2 por lâmina, cada um com o "por quê" ao lado. |
| Penúltima | Prova ou exemplo | Do arquivo do cliente. Sem prova: `cartao` com o rótulo "Exemplo do dia a dia". |
| Última | Fechamento | Uma ação só. Nada de resumir o carrossel. |

Cada lâmina: título de até 8 palavras e apoio de até 25 (na capa, até 15).

**Setor regulado (saúde, direito, finanças, nutrição, psicologia):** explique só o que o próprio cliente já afirma no arquivo ou o que é senso comum do dia a dia. Toda frase técnica (como o corpo, a lei ou o dinheiro funciona) entra na lista de lacunas como "validar com o profissional responsável antes de postar".

## Passo 4. Revisão anti-IA (obrigatória, antes de gerar as imagens)

Releia todas as lâminas e a legenda procurando o que entrega texto de IA. Achou, reescreva:

| Procure | Exemplo do erro | Troque por |
|---|---|---|
| Falso contraste ("não é X, é Y" com um lado abstrato) | "O problema não é a cadeira. É a postura." | A afirmação direta: "Ficar 3 horas sem levantar trava a lombar." |
| "Não só X, mas Y" / "merece X, não só Y" | "merece avaliação, não só analgésico" | "Dor que volta toda semana pede avaliação." |
| Lista genérica | "6 dicas para..." | Uma ideia por lâmina, com o porquê. |
| Frase feita de consolo ou de efeito | "Você não está sozinho", "transforme sua vida" | A cena concreta do público. |
| Travessão longo (—) | "Postura — o segredo" | Ponto final e frase nova. |
| Exclamação | "Agende já!" | Sem exclamação. No máximo uma na peça inteira. |
| Número sem fonte | "80% das pessoas..." | Tire, ou use a prova do arquivo do cliente. |
| Mais de uma ação no fim | "Salve, compartilhe e agende" | Uma ação só. |
| Lâminas com a mesma frase-molde | três lâminas seguidas "X faz Y" | Varie: pergunta, cena, número, ordem. |

Exceção: contraste em que os **dois lados são concretos** pode ficar ("A cadeira custou R$ 900. A lombar continua travando.").

## Passo 5. As lâminas em PNG

1. Copie `modelo.html` (pasta desta skill) para `carrossel-<tema>/carrossel.html` na pasta atual e crie `carrossel-<tema>/imagens/`.
2. **Escolha o estilo** na classe do `<body>`:

   | Estilo | Cara | Combina com |
   |---|---|---|
   | `vidro` | escuro, cartões translúcidos com brilho | tecnologia, serviço, curso |
   | `editorial` | papel claro, serifa itálica no destaque | saúde, consultoria, marca pessoal |
   | `contraste` | preto, caixa alta, faixa de cor | academia, varejo, promoção, opinião |
   | `acido` | preto com cor neon, letra larga | criativo, música, evento, moda jovem |
   | `eletrico` | fundo de cor forte, cartões pretos | loja virtual, aplicativo, educação |
   | `elegante` | serifa clássica, tom suave, moldura fina | casamento, estética, joia, arquitetura |
   | `canetao` | letra de mão enorme em papel de caderno | reflexão, conselho, lista, marca pessoal. Dispensa imagem |
   | `manchete` | foto em cima, título de notícia embaixo | novidade, curiosidade, negócio local, bastidor |
   | `duelo` | lâmina partida ao meio, um lado contra o outro | comparação, dois pontos de vista, humor do nicho |
   | `adesivo` | foto inteira com o texto em tarjas, como no story | rotina, maternidade, comida, viagem, relato pessoal |

   Os quatro últimos nasceram de carrosséis que passaram muito da média do próprio perfil no Instagram (ver `formatos-validados.md`). Eles pedem uma estrutura própria: leia a parte do estilo escolhido naquele arquivo antes de montar. Onde ele pedir diferente deste documento (tamanho da capa, bloco repetido), vale o que está lá.

   Olhe "Carrosséis já feitos" no arquivo do cliente. Cliente com estilo definido continua nele: é o que faz o perfil ter cara própria. **Imagem de referência do usuário** manda mais que a tabela: olhe, escolha o estilo mais próximo e ajuste.
3. **Cores:** no topo do arquivo, tire o comentário de `--cliente` (cor principal) e `--cliente-2` (segunda, usada em `vidro`, `eletrico` e no marca-texto do `canetao`) e ponha o hex. O resto da paleta e o contraste se ajustam sozinhos, inclusive sobre foto: botões e blocos usam a cor do cliente; nos textos ela clareia ou escurece até dar leitura. Fonte do cliente: se existir no Google Fonts, acrescente ao `<link>` e troque `--f-titulo` no estilo escolhido.
4. **Monte uma `<section class="lamina">` por lâmina** com os blocos do modelo e apague os que não usar:

   | Lâmina | Bloco |
   |---|---|
   | Capa | `h1` com uma a três palavras em `<em>`, `topo` com a pílula do @, e `objeto` ou `foto` |
   | O que o público vive | `cartao` com a cena, ou dois `balao` (o segundo com `dele`) |
   | Por que acontece | `cartao` para uma causa; `grade` com 2 ou 4 itens quando a causa aparece em lugares diferentes |
   | Virada | até 2 `passo`, `antes-depois`, ou `duelo` para ocupar a lâmina inteira |
   | Prova | `numero` (até 5 caracteres) ou `citacao`, só com prova real do arquivo do cliente |
   | Sem prova | `cartao` com o rótulo "Exemplo do dia a dia" |
   | Fechamento | `h2` com a ação, `acao` (o botão), o `objeto` da capa de novo e a pílula do @ |

   - Não use o mesmo bloco em duas lâminas seguidas. Toda lâmina leva um bloco além do título.
   - Alterne o fundo: `escura` em `editorial`, `eletrico`, `elegante` e `duelo`; `clara` em `contraste`, `acido` e `manchete`. `vidro`, `canetao` e `adesivo` não alternam.
   - **Duas opções para dar continuidade ao arrastar:** `ponte` (um objeto cortado entre duas lâminas) ou `infinito` (um fundo que atravessa todas; aí não alterne o fundo). Use no máximo uma.
   - **Círculo do @:** se o cliente mandou foto de perfil ou logo, ponha em `imagens/` e use `<i style="background-image:url(imagens/perfil.jpg)"></i>` dentro da `pilula`. Sem arquivo, fica um círculo na cor da marca; avise que dá para trocar.
5. **Ícones:** `<span class="ic" data-ic="clock"></span>`, com o nome de um arquivo da pasta `icones/` (liste a pasta e escolha; são 115). O exportador cola o desenho.
6. **Imagens:** siga a seção abaixo.
7. **Exporte:** `node <pasta desta skill>/exportar.mjs carrossel-<tema>/carrossel.html`. Ele usa o Chrome ou o Edge do computador e grava `lamina-01.png`, `lamina-02.png`... em 1080x1350. Se apontar problema (texto do modelo sem trocar, imagem faltando, texto demais), corrija e rode de novo: só está pronto quando disser "N de N lâminas prontas". Sem Node, peça para instalar em nodejs.org; não entregue o HTML como se fosse o carrossel.
8. **Abra todos os PNG e confira:** o assunto da capa se entende em um segundo no tamanho do celular, nenhum texto encosta em outro, a imagem está inteira e sem resto de fundo, e nenhuma lâmina parece só título e parágrafo. Corrija e exporte de novo.

### De onde vem a imagem

Pare no primeiro que servir:
1. **Foto real do cliente** (pessoa, lugar, produto): bloco `foto` (vertical, lâmina inteira), `foto meia` (horizontal, metade de cima) ou um lado do `duelo`. O texto nunca fica sobre o rosto: na `foto` ele vai embaixo; se o rosto estiver embaixo, acrescente `no-alto` na lâmina (`lamina com-foto no-alto`).
2. **Você tem ferramenta de gerar imagem nesta conversa:** use-a com os prompts de `prompts-de-imagem.md`.
3. **Não tem:** entregue ao usuário o prompt pronto, num bloco de código, com tudo preenchido (leia `prompts-de-imagem.md`). Diga em uma frase: cole no ChatGPT, no Gemini ou no Grok, baixe a imagem e salve em `carrossel-<tema>/imagens/` com o nome indicado. Enquanto isso, exporte uma versão sem imagem (sem `com-objeto` e sem o bloco `objeto`) para ele já ter o carrossel. Quando a imagem chegar, recorte, coloque e exporte de novo.

Um pedido de imagem por carrossel basta: o objeto da capa volta no fechamento. `manchete`, `duelo` e `adesivo` rendem mais com duas ou três fotos; entregue todos os prompts de uma vez.

O recorte do objeto é feito por `node <pasta desta skill>/recortar.mjs original.png recortado.png`. Detalhes e correções estão em `prompts-de-imagem.md`.

## Passo 6. A legenda

- Primeira linha: a tensão da capa com outras palavras.
- 3 a 5 linhas curtas com a virada.
- A ação única do fechamento.
- Até 5 hashtags do nicho e da cidade, se for negócio local.
- Aviso de responsabilidade só quando o arquivo do cliente pedir (saúde, direito, finanças).

## O que entregar

1. O roteiro de 4 linhas.
2. O texto de cada lâmina.
3. A legenda.
4. O caminho da pasta com os PNG.
5. O prompt da imagem, se ela ainda não existe.
6. A lista de `[FALTA: ...]`, se houver.

Por último, acrescente uma linha em "Carrosséis já feitos" no arquivo do cliente (data · tema · ângulo da capa · estilo). No próximo carrossel, leia essa lista e não repita ângulo.

## Erros comuns

- **Pular o arquivo do cliente porque "é só um carrossel".** O próximo vai começar do zero de novo.
- **Escrever as lâminas antes do roteiro.** Sai uma lista de dicas.
- **Entregar "como eu faria o visual".** Pronto é PNG na pasta.
- **Parar tudo esperando a imagem.** Entregue a versão sem imagem junto com o prompt.
- **Inventar número, depoimento ou nome para fechar a lâmina de prova.** Sem prova, use um exemplo rotulado como exemplo.
