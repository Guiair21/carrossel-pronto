# Prompts de imagem

Para quem usa ChatGPT, Gemini ou Grok (a conta grátis serve, dentro do limite de cada um). O Claude preenche o que está entre colchetes e entrega o prompt pronto. A pessoa cola, baixa a imagem e salva na pasta `imagens/` do carrossel com o nome indicado.

**Como escolher:**

| Quero | Modelo | Nome do arquivo | Bloco no carrossel |
|---|---|---|---|
| Um objeto marcante na capa | 1. Objeto | `objeto-capa-original.png` | `objeto` |
| Um objeto cortado entre duas lâminas | 1. Objeto | `objeto-ponte-original.png` | `ponte` |
| Uma cena ocupando a lâmina inteira | 2. Foto | `foto.png` | `foto` |
| Uma cena na metade da lâmina (`manchete`, `duelo`) | 2. Foto, versão horizontal | `foto-capa.png`, `lado-1.png` | `foto meia`, `lado` |
| Um fundo que atravessa todas as lâminas | 3. Panorama | `panorama.png` | `infinito` |

**O objeto tem que contar a história.** Escolha a coisa que aparece na cena do público, com algo errado ou inesperado nela: a cadeira com uma mola saltando, a agenda com páginas arrancadas, o carrinho de compras com uma roda só. Evite lâmpada, engrenagem, alvo, foguete, lupa e cérebro: são os primeiros que toda IA sugere.

## 1. Objeto recortado

```
Crie uma imagem quadrada de um único objeto: [OBJETO, COM O DETALHE QUE CONTA A HISTÓRIA].
Estilo: [MATERIAL E ACABAMENTO, ver tabela abaixo].
O objeto aparece inteiro, em ângulo de três quartos, no centro, com folga em volta: nenhuma parte encosta na borda.
Fundo: [branco puro #FFFFFF OU preto puro #000000], de uma cor só, sem degradê, sem chão, sem sombra no fundo, sem reflexo.
Não coloque texto, letras, números, logotipo, moldura nem outros objetos.
```

- **Cor do fundo:** objeto escuro ou colorido, peça fundo **branco**. Objeto claro, prateado ou de vidro, peça fundo **preto**. O recorte depende dessa diferença.
- Não peça "fundo transparente": algumas ferramentas desenham um quadriculado no lugar da transparência.

| Estilo do carrossel | Material e acabamento |
|---|---|
| `vidro` | render 3D, vidro fosco translúcido com detalhes na cor [COR DA MARCA], luz de estúdio suave |
| `editorial` | fotografia de produto, materiais reais e gastos pelo uso, luz natural lateral |
| `contraste` | fotografia de produto, luz dura de um lado só, cores saturadas, muito contraste |
| `acido` | render 3D, cromado líquido com reflexos em [COR DA MARCA] |
| `eletrico` | render 3D, plástico brilhante em [COR DA MARCA] e preto, formas arredondadas |
| `canetao` | fotografia de produto, objeto do dia a dia já usado, luz natural |
| `elegante` | fotografia de produto, cerâmica, tecido ou papel em tons de [COR DA MARCA], luz difusa |

Depois de salvar a imagem, o Claude tira o fundo com:

```
node <pasta desta skill>/recortar.mjs carrossel-tema/imagens/objeto-capa-original.png carrossel-tema/imagens/objeto-capa.png
```

Abra o resultado e confira. Sobrou fundo num vão fechado (alça, grade, espiral)? Rode de novo com `--furos` no fim do comando. Não use `--furos` quando o objeto tem partes lisas da mesma cor do fundo (tela preta em fundo preto, papel branco em fundo branco), porque elas somem.

## 2. Foto que ocupa a lâmina inteira

```
Crie uma fotografia vertical, proporção 4:5, de [PESSOA OU LUGAR] em [A CENA DO PÚBLICO, COM UM DETALHE CONCRETO].
Brasil, dias de hoje, ambiente comum, nada de escritório de banco de imagem.
Luz [natural de janela / fim de tarde / luminária à noite], câmera na altura dos olhos, foto documental, pele e tecidos com textura real.
O assunto principal fica na metade de cima. A metade de baixo é mais escura e simples, porque vou colocar texto ali.
Não coloque texto, letras, logotipo nem marca d'água.
```

**Versão horizontal** (metade da lâmina): troque "vertical, proporção 4:5" por "horizontal, proporção 3:2" e a frase do assunto principal por "O assunto principal fica no centro, com folga em volta." No `duelo`, peça as duas fotos na mesma conversa, com a mesma luz e o mesmo lugar, mudando só a situação.

Foto gerada não é prova: nunca use como se fosse cliente, paciente, resultado ou equipe de verdade. Para isso, só foto real e autorizada.

## 3. Panorama (carrossel infinito)

```
Crie uma imagem horizontal, a mais larga que você conseguir, de [TEXTURA OU PAISAGEM SIMPLES: ondas de seda, dunas, fumaça, luz atravessando vidro] em tons de [COR DA MARCA] e [COR DO FUNDO DO ESTILO].
A imagem flui da esquerda para a direita sem interrupção, com formas grandes e suaves e poucos detalhes pequenos.
Não coloque texto, pessoas, objetos, moldura nem divisões.
```

A imagem vai ser bem ampliada para atravessar o carrossel. Formas suaves aguentam; detalhe pequeno sai borrado. Para um objeto nítido passando de uma lâmina para outra, use a `ponte`.

## Se a imagem vier errada

Responda na mesma conversa, uma correção por vez:
- **Fundo com sombra, degradê ou chão:** "Mantenha o objeto igual. Troque o fundo por [branco/preto] puro, de uma cor só, sem sombra."
- **Objeto cortado na borda:** "Mantenha tudo igual e afaste a câmera, para o objeto aparecer inteiro com folga em volta."
- **Veio texto na imagem:** "Gere de novo sem nenhuma letra ou número."
