# Direção de arte

Este arquivo decide se o carrossel parece feito por um designer ou por uma IA. Leia inteiro antes de desenhar a primeira lâmina.

A diferença entre os dois cabe numa frase: **o carrossel bom é um lugar com objetos, e o genérico é uma fila de caixas com texto.** No carrossel genérico, cada lâmina tem a mesma moldura e só o texto muda (título, cartão, ícone dentro de um quadrado, fundo chapado). No bom, cada lâmina é composta em torno de uma imagem que conta a ideia daquela lâmina, e todas as imagens vêm do mesmo mundo.

## 1. O conceito, numa frase

Antes de qualquer cor, escreva o que o carrossel inteiro **é** visualmente, numa frase, a partir do roteiro:

- "Um Reel que viajou por envios" → o mundo é de aviões de papel, porque o avião é o símbolo de "enviar" no Instagram.
- "O prompt que você vê é a ponta; a skill é o que está embaixo" → um iceberg.
- "Um post feito inteiro no Claude, estilo japonês" → máscara kitsune, origami, lanterna, torii.

O conceito sai **do assunto**, não da moda. Pergunte: que objeto do mundo real a pessoa associaria a essa ideia sem explicação? Pode ser **literal** (o print real, a foto do produto, o quadro do vídeo) ou **figurado** (o avião de papel no lugar de "enviar", o novelo no lugar de "confusão"). O bom carrossel mistura os dois: a prova é literal, a ideia é figurada.

Evite o primeiro objeto que toda IA sugere: lâmpada, engrenagem, alvo, foguete, lupa, cérebro, balança, aperto de mão. Se o seu conceito é um desses, procure o segundo.

## 2. O mundo visual

Um mundo é um conjunto de objetos que dividem **material, luz e paleta**. Escreva em 3 linhas:

- **Objetos:** de 3 a 6, todos do mesmo universo (avião inteiro, avião amassado, revoada, avião vermelho; ou máscara, tsuru, lanterna, carpa, torii).
- **Material e luz:** um só para todos ("papel metálico acetinado, luz de estúdio suave vinda da esquerda"). É isso que faz 8 imagens parecerem de um ensaio só.
- **Paleta 2 + 1:** duas cores dominantes (fundo escuro e fundo claro, ou fundo e acento) e **uma cor guardada**, que só aparece no fim (o vermelho do último avião, o torii vermelho). A cor guardada é o que faz a última lâmina parecer um desfecho.

**Do cliente para as 4 cores do modelo** (`--escuro`, `--claro`, `--acento`, `--guardada`), quando ele deu uma ou duas:
- A cor mais forte da marca vira o **acento**. É ela que aparece na pausa e na itálica.
- **Escuro:** a cor da marca bem escurecida (quase preta, com um fundo dela), ou preto se a marca já é escura. **Claro:** a cor clara da marca, ou um papel quente (#EFEDE8).
- A **pausa** precisa se separar do fundo escuro à primeira vista. Se o acento for escuro demais para isso (petróleo, vinho, marinho), faça a pausa no claro com o número no acento, ou clareie o acento só na pausa.
- **Guardada:** uma cor que ainda não apareceu e combina com a marca (complementar ou quente). Se o cliente tiver uma terceira cor, ela é a guardada.

## 3. Uma imagem por lâmina, já no roteiro

No roteiro, cada lâmina ganha uma linha a mais: **a imagem**. Toda lâmina tem uma, e ela mostra a ideia daquela lâmina:

| A lâmina diz | A imagem mostra |
|---|---|
| "Meu Reel típico chega em 147" | um avião amassado, caído no chão |
| "Quem via mandava, quem recebia mandava de novo" | 1 avião que vira 2, que viram 4, que viram 8 |
| "O Reel tinha três camadas e mais nada" | o Reel desmontado em camadas soltas no ar |

A imagem pode ser gerada (objeto do mundo), real (print, foto, quadro de vídeo do cliente) ou **desenhada em código** (número gigante, barra, mockup de chat, diagrama). Desenhada em código também conta, desde que tenha forma própria: um número de 400 px ou uma barra que passa do fim são imagens; um ícone de 60 px dentro de um quadrado não é.

## 4. Tipografia: três vozes

| Voz | Para quê | Exemplos do Google Fonts |
|---|---|---|
| Display | título e número gigante, em caixa alta | Bebas Neue, Anton, Archivo Black, Big Shoulders Display, Oswald |
| Itálica de acento | **uma palavra ou expressão por título**, a que carrega a emoção | Instrument Serif, Playfair Display, DM Serif Display, Fraunces |
| Corpo | apoio, rótulos, botão | Plus Jakarta Sans, Inter Tight, Manrope, Sora |

- A itálica entra no meio do título em caixa alta e na cor de acento: "6,9 *segundos*", "TRÊS PERGUNTAS, *nessa ordem.*" É o detalhe que mais separa a peça de um modelo pronto.
- Mono (JetBrains Mono, IBM Plex Mono) só quando o assunto é código ou terminal.
- Se o cliente tem fonte própria, ela entra no lugar de uma das três vozes.
- Escala: o título é grande (de 84 a 130 px), o número gigante passa de 300 px e o corpo fica entre 30 e 36 px. Nada abaixo de 21 px.
- **Caixa alta muda o texto:** "15h" vira "15H", "kg" vira "KG", "iPhone" vira "IPHONE". Unidade, sigla de medida e nome de marca vão num `<span style="text-transform:none">`.
- **Acento em caixa alta** (Â, Ã, É, Ç) bate na linha de cima quando o `line-height` do título está abaixo de 0,9. Título com acento: 0,95.

## 5. O que nunca entra

Estas coisas denunciam peça de IA. Não use:
- **Chapéu** em letra pequena e espaçada com tracinho antes do título ("— BASTIDOR · 1 REEL", "— O MERCADO"). O título abre direto.
- **Número de página** ("01 / 08", "3/10"). A moldura fixa é só o @ do perfil.
- **Cartão com ícone dentro de um quadrado**, sobretudo em grade de 2x2 ou de 4. Se a ideia tem quatro partes, mostre as quatro como objetos, camadas ou etapas de um desenho.
- **Fundo chapado** sem textura nem luz.
- **"Arrasta pro lado"** em mais de uma lâmina.
- O mesmo arranjo em duas lâminas seguidas.

## 6. Grade fixa: o que se repete em toda lâmina

Nos carrosséis que dão certo, o leitor sabe onde olhar a cada deslizada. A imagem muda; o lugar das coisas, não.

- **Título no alto**, sempre na mesma altura e na mesma margem (no exemplo, 84 px da esquerda e 120 px do topo).
- **Imagem no meio**, ocupando a faixa inteira entre o título e o texto. Nada de quadrante vazio.
- **Texto embaixo**, ancorado na mesma linha de base: uma frase de corpo (34 px) e, quando houver, um **destaque** com barra de cor à esquerda, um rótulo curto em cor e a frase em negrito.
- O @ no mesmo canto em todas.
- A capa e o fecho podem quebrar a grade (número gigante, objeto que sangra), mas o texto de baixo continua no mesmo lugar.

Lâmina sem frase de corpo fica com cara de pôster solto. Toda lâmina do meio leva uma frase que explica a imagem.

## 7. Peças de composição

Não são moldes: são jeitos de montar, e a mesma peça sai diferente em cada carrossel. O `modelo.html` traz o CSS de cada uma, e `exemplos/avioes/carrossel.html` mostra todas funcionando juntas.

| Peça | O que é | Bom para |
|---|---|---|
| **Objeto que sangra** | o objeto é grande e sai pela borda, dividindo o espaço com o título | capa, virada, fecho |
| **Ponte** | o mesmo objeto cortado entre duas lâminas: metade no fim de uma, metade no começo da outra | da capa para a 2, para fazer arrastar |
| **Número gigante** | de 300 a 640 px, cheio ou só contorno, e a palavra da unidade em itálica embaixo | prova, dado, comparação |
| **Camadas** | o objeto desmontado em 3 a 5 placas soltas no ar, com rótulos numerados ao lado | "o que tem dentro", processo, receita |
| **Mockup** | celular com print real, balão de conversa, terminal, barra de progresso, lista de tarefas | prova literal, bastidor |
| **Corrente** | o objeto se multiplicando ou se ligando por linhas pontilhadas | efeito em cadeia, crescimento, consequência |
| **Lista com destaque** | 2 a 4 itens deslocados, o mais importante com peso diferente (cor cheia, tamanho, o objeto do mundo ao lado). Desenhe a lista do jeito do mundo do carrossel: degraus, marcos no caminho do objeto, etapas de uma transformação. Pílula com número é só um jeito, e o mais batido | perguntas, passos, checklist |
| **Riscado** | o que ficou de fora, em pílulas com linha na cor de acento | o que não precisa, mito, erro |
| **Pausa de cor** | uma lâmina inteira na cor de acento, no meio do carrossel | o número ou a frase da virada |
| **Cor guardada** | a cor que não apareceu até ali surge no último objeto e no botão | fecho |

**Ritmo:** alterne fundo escuro, fundo claro e uma pausa de cor, que cai na virada (perto do meio). Com 6 a 8 lâminas: uma pausa só, e nunca três lâminas seguidas com o mesmo fundo.

**O fecho muda a cada carrossel.** A escada na penúltima e o objeto na cor guardada com botão na última são o fecho do exemplo, não uma regra. Feche com a peça que a ideia pede: o objeto da capa voltando transformado, uma pergunta grande, um antes e depois, a prova final.

**Integração:** objeto pousado em outro (mola sobre a cadeira, avião na pílula) precisa de sombra de contato embaixo e, se o apoio é macio, de um leve afundado. Sem isso, parece colagem. Peça a cena junta no prompt quando o contato importa.

**Textura:** toda lâmina leva grade fina, grão e vinheta (já estão no `modelo.html`). A luz vem do mesmo lado das imagens.

## 8. A conferência de designer

Depois de exportar, abra cada PNG e responda sim ou não. Um "não" volta para o HTML:

1. Tapando o texto, a imagem sozinha já diz alguma coisa da lâmina?
2. Todas as imagens parecem do mesmo ensaio (material, luz, cor)?
3. Alguma lâmina ficou parecendo título, parágrafo e enfeite? Se ficou, falta a imagem.
4. A cor guardada aparece só no fim?
5. Algum texto encosta em outro, em objeto ou na borda?
6. Tem chapéu com tracinho, número de página ou ícone em quadrado? (Se tem, tire.)
7. O português está certo letra por letra, inclusive em caixa alta?
8. Olhando todas lado a lado, dá para dizer em uma frase qual é o mundo do carrossel?
9. A metáfora se lê sem o texto? (Uma mola comprimida que parece pilha de anéis não conta a ideia: refaça a imagem.)
10. O fecho é diferente do fecho do exemplo e do último carrossel deste cliente?
