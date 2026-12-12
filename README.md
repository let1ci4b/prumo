<div align="center">

<img src="compartilhar.jpg" alt="Card da Prumo Fisioterapia: logo, a frase Seu corpo de volta ao prumo e uma foto de alongamento de ombro com o ângulo medido." width="720">

# Prumo Fisioterapia

Site de uma fisioterapeuta que atende no consultório e em casa: o exemplo do **site para o seu negócio**, o pacote base, sem nenhum adicional.

[Ver o site](https://prumo-dmx.pages.dev/) · [Declaração de acessibilidade](https://prumo-dmx.pages.dev/acessibilidade.html) · [Privacidade](https://prumo-dmx.pages.dev/privacidade.html)

![Status: no ar](https://img.shields.io/badge/status-no%20ar-2F5D50)
![WCAG 2.2 AA](https://img.shields.io/badge/WCAG-2.2%20AA-1F1D1B)
![HTML, CSS e JS](https://img.shields.io/badge/HTML%20%C2%B7%20CSS%20%C2%B7%20JS-sem%20montagem-5A554F)

</div>

> [!NOTE]
> **Exemplo fictício de portfólio.** A Prumo, a fisioterapeuta Helena Duarte, os valores, o endereço e o número do CREFITO são inventados. As imagens são ilustrativas, feitas com IA. O WhatsApp leva à Letícia.

## Vitrine

<img src="docs/vitrine.webp" alt="O site no computador e no celular: o título Seu corpo de volta ao prumo com uma fita coral na palavra prumo, o botão azul Marcar avaliação pelo WhatsApp e uma foto colada com fitas, com o ângulo do ombro desenhado por cima.">

## Sobre o projeto

| | |
|---|---|
| **Cliente** | Prumo Fisioterapia, Florianópolis (SC) |
| **Tipo** | Site para o seu negócio (R$ 690, ou R$ 520 na promoção): uma página, o início e mais 5 partes, ferramentas Essencial |
| **Público** | Adultos com dor nas costas, no pescoço ou nas articulações, quem se recupera de cirurgia e pessoas mais velhas que preferem atendimento em casa |
| **Versão** | 1.0 · dezembro de 2026 |
| **Feito por** | [Letícia Beatriz](https://leticiabeatriz.dev.br/) |

## Destaques

- **Ficha de avaliação:** etiquetas em letra de máquina, numeração 01 a 05 e uma régua de 60 minutos na primeira consulta, como os papéis que a fisioterapeuta preenche.
- **Fita e goniômetro:** fotos "coladas" com pedaços de fita colorida e, no início, o ângulo do ombro medido por cima da foto. Tudo em CSS e SVG, sem animação paga.
- **Tudo o que a pessoa precisa para decidir:** o que ela trata, como é a primeira consulta, consultório ou em casa com valores à vista, quem é a profissional (com o CREFITO) e como marcar.
- **Regras da área da saúde:** nenhuma promessa de resultado, nenhum antes e depois, registro profissional visível e imagens só de ambiente e exercício.
- **Menu de acessibilidade:** tamanho do texto até 160%, alto contraste, parar animações, fonte mais legível, mais espaço entre linhas e links destacados.
- **Card de compartilhamento e ícone:** o link aparece com imagem e título no WhatsApp e nas redes, e a aba mostra o ícone da marca.
- **Rodapé padrão:** contato, onde e quando, links e acessibilidade, igual em todas as páginas.

| | |
|---|---|
| <img src="docs/trato.webp" alt="Parte O que eu trato: seis itens numerados em três colunas, cada um com uma etiqueta azul."> | <img src="docs/atendimento.webp" alt="Parte No consultório ou na sua casa: duas fotos coladas com fita, o que inclui e o valor de cada atendimento."> |
| O que eu trato | Consultório ou em casa |

## Qualidade

Testes rodados em 11/12/2026, com a página servida localmente.

| Teste | Resultado |
|---|---|
| axe-core (WCAG 2.2 AA) | Nenhuma violação em 390 e 1440 px, com texto a 100% e a 160%, nas 5 páginas |
| html-validate e validador W3C | html-validate sem erros nas 5 páginas |
| Lighthouse no celular | Medir no PageSpeed no endereço publicado |
| Peso da primeira carga (celular) | Cerca de 310 KB (12 arquivos) |
| Texto em 160% | Nada cortado e nada passando da largura da tela; o botão principal aparece sem rolar em 390 × 844 |
| Teclado | Percurso completo com Tab, foco sempre visível |
| Movimento reduzido | Só a barra de progresso e a entrada suave do início se mexem; com movimento reduzido, nada |

## Tecnologias

| | |
|---|---|
| **Base** | HTML, CSS (Grid) e JavaScript puros, sem montagem |
| **Fontes** | Archivo (títulos e texto, variável) e IBM Plex Mono (etiquetas), licença SIL Open Font License, hospedadas junto do site |
| **Hospedagem** | Cloudflare Pages |
| **Métricas** | Cloudflare Web Analytics (sem cookies) |

## Rodar no computador

1. Baixe o repositório (botão **Code → Download ZIP**) e descompacte.
2. Abra um terminal na pasta e rode `npx http-server -c-1` (precisa do Node 22).
3. Abra o endereço que aparecer (por exemplo, `http://127.0.0.1:8080`).

## O que muda e onde

| O quê | Arquivo |
|---|---|
| Textos, valores, horários, bairros e CREFITO | `index.html` |
| Número e mensagem do WhatsApp | atributos `data-whats` e `data-msg` do `<body>`, em cada página |
| Cores, fontes e arredondados | começo de `css/estilo.css` (bloco "Marca do cliente") |
| Fotos | `img/` |
| Card de compartilhamento | `compartilhar.jpg` (1200 × 630) |
| Ícones | `favicon.svg`, `favicon.ico`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` |
| Rodapé | final das 4 páginas (igual em todas) |
| Declaração de acessibilidade e Privacidade | `acessibilidade.html` e `privacidade.html` |

## Estrutura

```
index.html             página principal
acessibilidade.html    Declaração de acessibilidade
privacidade.html       Privacidade (LGPD)
404.html               página de erro
css/estilo.css         visual (marca no começo do arquivo)
js/principal.js        WhatsApp, barra do topo e ano do rodapé
js/acessibilidade.js   menu de acessibilidade (padrão)
img/                   logo e fotos
fontes/                Archivo e IBM Plex Mono (woff2)
bio.html               página de links para a bio do Instagram
docs/                  imagens deste README
_headers               cache e segurança (Cloudflare)
robots.txt, sitemap.xml, site.webmanifest
```

## Publicar

No Cloudflare Pages, com **Connect to Git** ligado a este repositório: Framework preset **None**, Build command vazio, Build output directory `/`. Cada mudança no GitHub vai para o ar sozinha.

## Créditos

Design, código e conteúdo: Letícia Beatriz. Fontes: Archivo e IBM Plex Mono (SIL OFL). Imagens ilustrativas geradas com IA (Gemini).

<div align="center"><sub>Feito com acessibilidade desde o começo · <a href="https://leticiabeatriz.dev.br/">Letícia Beatriz</a></sub></div>
