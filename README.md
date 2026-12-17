# Carrossel pronto · skill para o Claude Code

Você pede um carrossel e recebe as lâminas em PNG, nas cores do cliente, com texto que não parece IA.

Feito por **Guilherme Carlos da Silva** ([@euguicarlos](https://www.instagram.com/euguicarlos/)), em português.

## O que ela faz

1. **Guarda o cliente num arquivo.** Na primeira vez, faz 8 perguntas de uma vez (público, jeito de falar, cores, o que o cliente nunca diz, prova real). Daí em diante, lê o arquivo e não pergunta de novo.
2. **Escreve o roteiro antes das lâminas:** tensão da capa, virada, prova e uma ação só no fim.
3. **Uma ideia por lâmina.** Nada de "6 dicas para..." amontoadas.
4. **Passa um pente fino anti-IA:** falso contraste ("não é X, é Y"), frase de efeito, travessão, exclamação, número sem fonte.
5. **Escolhe entre 10 estilos** prontos, com 115 ícones e fontes do Google, e aplica a cor do cliente.
6. **Escreve o prompt da imagem.** Você cola no ChatGPT, no Gemini ou no Grok, salva na pasta, e ela tira o fundo e encaixa no carrossel.
7. **Gera os PNG em 1080x1350** com o Chrome ou o Edge que você já tem. Sem pacote para instalar.

Quatro dos estilos (canetão, manchete, duelo e adesivo) vieram do estudo de carrosséis que passaram muito da média do próprio perfil. Os números estão em `formatos-validados.md`.

![Os 10 estilos](exemplos/estilos.png)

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

O computador precisa do [Node](https://nodejs.org) e do Chrome ou do Edge.

## O que vem na pasta

| Arquivo | Para quê |
|---|---|
| `SKILL.md` | O método que o Claude segue |
| `cliente-modelo.md` | Modelo do arquivo de cada cliente |
| `modelo.html` | Os 10 estilos e os blocos das lâminas |
| `formatos-validados.md` | De onde vieram os 4 últimos estilos e como montar cada um |
| `prompts-de-imagem.md` | Prompts para gerar objeto, foto e fundo |
| `icones/` | 115 ícones do Lucide |
| `exportar.mjs` | Gera os PNG pelo navegador do computador |
| `recortar.mjs` | Tira o fundo liso da imagem gerada |
| `navegador.mjs` | Acha o Chrome ou o Edge (usado pelos dois acima) |

## Isso é 1 de 19

O carrossel é uma etapa só. No **[Kit Social Media com IA](https://guicarlos.com.br/kit/)** estão as 15 skills e as 4 ferramentas que eu uso para ir do tema ao post publicado e medido: pauta da semana, roteiro de Reels, voz própria, desmonte de Reel viral e campanha no Meta Ads.

## Referências

Montada a partir do meu fluxo de produção do @euguicarlos. Também estudei o [frontend-slides](https://github.com/zarazhangrui/frontend-slides) (MIT), de Zara Zhang. Nenhum código foi copiado.

Os ícones são do [Lucide](https://lucide.dev), licença ISC (texto em `icones/LICENCA-LUCIDE.txt`). As fontes são carregadas do [Google Fonts](https://fonts.google.com). As imagens dos exemplos foram geradas por IA.

## Licença

MIT. Pode usar, adaptar e redistribuir, mantendo o aviso de licença.
