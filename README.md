# Carrossel pronto · skill para o Claude Code

Você pede um carrossel e recebe as lâminas em PNG com cara de peça de designer: um conceito visual, imagens que contam a ideia de cada lâmina e texto que não parece IA.

Feito por **Guilherme Carlos da Silva** ([@euguicarlos](https://www.instagram.com/euguicarlos/)), em português.

## O que ela faz

1. **Guarda o cliente num arquivo.** Na primeira vez, faz 8 perguntas de uma vez (público, jeito de falar, cores, o que o cliente nunca diz, prova real). Daí em diante, lê o arquivo e não pergunta de novo.
2. **Escreve o roteiro antes das lâminas:** tensão da capa, virada, prova e uma ação só no fim.
3. **Acha o conceito visual do carrossel** e monta um mundo para ele: um conjunto de objetos com o mesmo material, a mesma luz e uma paleta de duas cores mais uma guardada para o fim.
4. **Planeja uma imagem por lâmina,** literal (o print, a foto do cliente) ou figurada (o objeto que mostra a ideia).
5. **Escreve os prompts das imagens,** todos com o mesmo bloco de estilo, para você colar no ChatGPT, no Gemini ou no Grok. Depois tira o fundo e encaixa.
6. **Compõe cada lâmina para a sua ideia:** objeto que sangra pela borda, objeto que atravessa de uma lâmina para a outra, número gigante, camadas, mockup, escada. Nada de cartão com ícone e moldura repetida.
7. **Passa um pente fino anti-IA** no texto e no visual, e gera os PNG em 1080x1350 com o Chrome ou o Edge que você já tem. Sem pacote para instalar.

![Exemplo: o Reel que viajou por envios](exemplos/avioes/folha.jpg)

## Instalar

Precisa do [Claude Code](https://claude.com/claude-code), que funciona com a assinatura paga do Claude.

Mais fácil: abra o Claude Code e peça

> Instala a skill do repositório https://github.com/Guiair21/carrossel-pronto na minha pasta de skills.

Ou pelo terminal:

```
git clone https://github.com/Guiair21/carrossel-pronto ~/.claude/skills/carrossel-pronto
```

Abra uma conversa nova no Claude Code e peça:

> Faz um carrossel pro meu cliente [nome] sobre [tema].

O computador precisa do [Node](https://nodejs.org), do Chrome ou do Edge e de internet (as fontes vêm do Google Fonts).

## O que vem na pasta

| Arquivo | Para quê |
|---|---|
| `SKILL.md` | O método que o Claude segue |
| `cliente-modelo.md` | Modelo do arquivo de cada cliente |
| `direcao-de-arte.md` | Conceito, mundo visual, tipografia, peças de composição e a conferência de designer |
| `modelo.html` | O kit: paleta, fontes, textura, peças e o verificador das lâminas |
| `exemplos/avioes/` | Um carrossel resolvido, com as imagens e as lâminas prontas |
| `formatos-validados.md` | Quatro estruturas tiradas de carrosséis que passaram muito da média do perfil |
| `prompts-de-imagem.md` | Prompts das imagens, com o bloco de mundo que deixa todas no mesmo estilo |
| `icones/` | 115 ícones do Lucide, para detalhes como o botão do fim |
| `exportar.mjs` | Gera os PNG pelo navegador do computador |
| `recortar.mjs` | Tira o fundo liso da imagem gerada |
| `navegador.mjs` | Acha o Chrome ou o Edge (usado pelos dois acima) |

## Isso é 1 de 19

O carrossel é uma etapa só. No **[Kit Social Media com IA](https://guicarlos.com.br/kit/)** estão as 15 skills e as 4 ferramentas que eu uso para ir do tema ao post publicado e medido: pauta da semana, roteiro de Reels, voz própria, desmonte de Reel viral e campanha no Meta Ads.

## Referências

Montada a partir do meu fluxo de produção do @euguicarlos. Também estudei o [frontend-slides](https://github.com/zarazhangrui/frontend-slides) (MIT), de Zara Zhang. Nenhum código foi copiado.

Os ícones são do [Lucide](https://lucide.dev), licença ISC (texto em `icones/LICENCA-LUCIDE.txt`). As fontes são carregadas do [Google Fonts](https://fonts.google.com). Os objetos do exemplo foram gerados por IA; o quadro do Reel é real, do @euguicarlos.

## Licença

MIT. Pode usar, adaptar e redistribuir, mantendo o aviso de licença.
