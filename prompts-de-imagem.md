# Prompts de imagem

Para gerar as imagens do carrossel no ChatGPT, no Gemini ou no Grok (a conta grátis serve, dentro do limite de imagens de cada um), ou em qualquer ferramenta de imagem que o Claude tenha na conversa. O Claude preenche o que está entre colchetes e entrega todos os prompts de uma vez, cada um com o nome do arquivo. A pessoa cola, baixa e salva na pasta `imagens/` do carrossel.

## O bloco de mundo (vai no começo de TODOS os prompts do carrossel)

É ele que faz as imagens parecerem de um ensaio só. Escreva uma vez, a partir do mundo visual do roteiro (`direcao-de-arte.md`, seção 2), e repita igual em cada prompt:

```
Mundo visual deste ensaio: [MATERIAL E ACABAMENTO, ex.: papel metálico dourado acetinado, dobras nítidas].
Luz: [ex.: luz de estúdio suave vinda da esquerda, sombra própria sutil]. Paleta: [AS CORES DO CLIENTE, com hex].
Fotorrealista, nível de foto de produto premium. Sem texto, sem letras, sem números, sem logotipo, sem mão, sem moldura.
```

Na mesma conversa, peça uma imagem de cada vez, sempre com o bloco: a ferramenta mantém o estilo melhor assim. Se cada imagem sai de uma chamada separada (como numa ferramenta que o Claude roda), passe a **primeira imagem aprovada como referência** nas seguintes (anexada no chat, ou na opção de imagem de referência da ferramenta), pedindo o mesmo material, a mesma espessura e a mesma luz.

## 1. Objeto recortado (a maioria das lâminas)

```
[BLOCO DE MUNDO]
Imagem de um único objeto: [O OBJETO, COM O DETALHE QUE CONTA A IDEIA DA LÂMINA, ex.: um avião de papel amassado, caído de lado no chão].
Ângulo: [três quartos de cima / de frente / de perfil], [em voo para a direita / parado].
O objeto aparece inteiro, com folga em volta: nenhuma parte encosta na borda.
Fundo: [branco puro #FFFFFF OU preto puro #000000], de uma cor só, sem degradê, sem chão, sem brilho em volta.
```

- **Cor do fundo:** objeto escuro ou colorido, peça fundo **branco**. Objeto claro, prateado ou de vidro, peça fundo **preto**. O recorte depende dessa diferença.
- Se a ferramenta entrega PNG com fundo transparente de verdade (o arquivo abre sem fundo), melhor ainda. Rode o recorte mesmo assim: ele apara a margem vazia em volta. Não confie no quadriculado: algumas ferramentas desenham o xadrez como se fosse transparência.
- **Variações do mesmo objeto contam a história:** inteiro, amassado, em revoada, numa cor diferente no fim. Peça cada variação com o mesmo bloco de mundo.

Depois de salvar, o Claude tira o fundo liso com:

```
node <pasta desta skill>/recortar.mjs carrossel-tema/imagens/aviao-original.png carrossel-tema/imagens/aviao.png
```

Abra o resultado e confira. Sobrou fundo num vão fechado (alça, grade, espiral)? Rode de novo com `--furos` no fim do comando. Não use `--furos` quando o objeto tem partes lisas da mesma cor do fundo (tela preta em fundo preto, papel branco em fundo branco), porque elas somem.

## 2. Vários objetos em formação (revoada, pilha, corrente)

```
[BLOCO DE MUNDO]
Imagem de [NÚMERO] [OBJETOS] de tamanhos diferentes, [voando juntos numa trilha diagonal do canto inferior esquerdo para o superior direito / empilhados / enfileirados],
os da frente maiores e nítidos, os do fundo menores e um pouco desfocados.
Fundo: [branco puro / preto puro], de uma cor só, sem chão.
```

## 3. Aparelho para mostrar um print (mockup)

```
Um smartphone moderno preto fosco de bordas finas, visto exatamente de frente, reto e centralizado,
tela totalmente preta e vazia, sem interface, sem reflexo forte. Luz de estúdio suave, fotorrealista.
Fundo branco puro, sem chão. Sem texto, sem logotipo, sem mão.
```

O print real do cliente entra por cima da tela, no HTML (bloco `.fone` do `modelo.html`). Assim a prova continua sendo a imagem verdadeira, e não um print desenhado pela IA.

## 4. Foto de cena (quando a ideia é uma situação, não um objeto)

```
[BLOCO DE MUNDO, só a luz e a paleta]
Fotografia vertical, proporção 4:5, de [PESSOA OU LUGAR] em [A CENA DO PÚBLICO, COM UM DETALHE CONCRETO].
Brasil, dias de hoje, ambiente comum, nada de escritório de banco de imagem. Câmera na altura dos olhos, foto documental, textura real.
O assunto fica em [cima / à direita]; [embaixo / à esquerda] é mais simples e escuro, porque vai texto ali.
```

Foto gerada não é prova: nunca use como se fosse cliente, paciente, resultado ou equipe de verdade. Para isso, só foto real e autorizada.

## Se a imagem vier errada

Responda na mesma conversa, uma correção por vez:
- **Mudou o estilo em relação às outras:** "Mesmo material, mesma luz e mesma cor das imagens anteriores desta conversa."
- **Fundo com sombra, degradê ou chão:** "Mantenha o objeto igual. Troque o fundo por [branco/preto] puro, de uma cor só."
- **Objeto cortado na borda:** "Mantenha tudo igual e afaste a câmera, para o objeto aparecer inteiro com folga em volta."
- **Veio texto na imagem:** "Gere de novo sem nenhuma letra ou número."
- **Saiu genérico (lâmpada, engrenagem, foguete):** volte ao conceito e troque o objeto, não o prompt.
