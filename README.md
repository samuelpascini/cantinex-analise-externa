# Projeto Cantinex — Análise Externa

Site do one-stop shop do Projeto Cantinex (IBMEX) com as análises externas do Cantin da Mari. Cada análise tem a sua própria pasta e página; as partes visuais comuns ficam em `compartilhado/`.

## Abrir
Publique a pasta inteira em uma hospedagem estática (por exemplo, GitHub Pages) ou rode um servidor local na raiz do repositório:

```bash
python3 -m http.server 8000
# depois abra http://localhost:8000
```

Não é preciso instalar nada. Abrir os arquivos com duplo clique também funciona, mas alguns navegadores bloqueiam a navegação entre pastas nesse modo; prefira o servidor local.

## Estrutura

```
cantinex-analise-externa/
├── index.html                 Página inicial (provisória) com a escolha da análise
├── compartilhado/
│   ├── tema.css               Cores do design system e tema escuro, usados por todas as páginas
│   ├── menu.css               Aparência do menu do site e do botão "Menu"
│   ├── menu.js                Menu do site (Início, Análise de Mercado, Público-Alvo), botão de tema e transição entre páginas
│   ├── rolagem.js             Rolagem levemente desacelerada da roda do mouse
│   └── img/ibmex.png          Logo IBMEX do cabeçalho
├── mercado/                   Análise de Mercado ("O que os dados dizem")
│   ├── index.html             Estrutura da página
│   ├── styles.css             Estilos da página
│   ├── app.js                 Renderização, filtros, leitura, gráficos e recomendações
│   ├── cards.js               Conteúdo: categorias, logos e artigos
│   ├── entrada.js             Entrada animada dos cards e das logos
│   └── assets/                Logos das fontes e recorte da foto de abertura
└── publico-alvo/              Análise de Público-Alvo (Consumidores e Motivações de consumo)
    ├── index.html             Estrutura e textos da página
    ├── publico-alvo.css       Estilos da página
    └── publico-alvo.js        Abertura dividida, menu de tópicos, legendas e indicadores
```

Para adicionar uma nova análise (por exemplo, Concorrentes):
1. Crie uma pasta com o próprio `index.html`.
2. No `<head>`, carregue `../compartilhado/tema.css` e `../compartilhado/menu.css` antes do CSS da página.
3. Copie o cabeçalho de uma das análises (logo IBMEX e botão `id="mbtn"`).
4. No fim do `<body>`, antes dos scripts da página, carregue `<script src="../compartilhado/menu.js" data-raiz="../" data-atual="nome-da-pasta"></script>` e `<script src="../compartilhado/rolagem.js"></script>`.
5. Em `compartilhado/menu.js`, inclua a análise na lista `PAGINAS`, e acrescente um cartão na página inicial.

## Navegação e tema
- O cabeçalho de todas as páginas tem só a logo IBMEX (que leva à página inicial) e o botão "Menu".
- O menu é o mesmo em todas as páginas: Início, Análise de Mercado e Público-Alvo, com a página atual destacada em dourado. Ele é montado por `compartilhado/menu.js`; clicar na página atual volta ao começo dela (no Público-Alvo, à abertura dividida).
- A troca de tema claro/escuro fica dentro do menu, em "Aparência". A escolha é salva no navegador (`localStorage`, chave `cantinex-tema-v1`) e vale para o site inteiro.

## Animações
- **Troca de página:** a página atual sai deslizando para a direita e a nova entra pela esquerda, em qualquer navegador. Vale para o menu, os cartões da página inicial e a logo do cabeçalho. A saída é feita por `compartilhado/menu.js` (função `ir`), que deixa um aviso em `sessionStorage`; o script no `<head>` de cada página lê esse aviso e aplica a entrada (estilos no fim de `compartilhado/menu.css`).
- **Entrada da Análise de Mercado:** o título sobe, a foto aparece e os cards surgem em sequência; cada logo aparece só depois de carregada (`mercado/entrada.js` e o fim de `mercado/styles.css`). A animação se repete quando a grade é filtrada.
- **Rolagem:** a roda do mouse rola um pouco mais devagar e com desaceleração suave (`compartilhado/rolagem.js`, ajustável em `VELOCIDADE` e `SUAVIDADE`). Toque, trackpad, teclado e áreas com rolagem própria continuam com o comportamento normal.
- Tudo isso é desligado para quem ativou "reduzir movimento" no sistema.

## Análise de Mercado: cadastrar ou atualizar um artigo
O conteúdo fica em `mercado/cards.js`. A página carrega esse arquivo diretamente: o que for alterado nele aparece no site.

Copie um objeto existente no array `ART`, separe os objetos por vírgula e use um `id` único (sem espaços). Exemplo de estrutura (os textos entre colchetes são placeholders, substitua antes de publicar):

```js
{
  id: "novo-artigo",
  cat: "delivery",
  tags: ["delivery", "operacao"],
  icon: "moto",
  tint: "a",
  src: "Abrasel",
  title: "[Título do artigo]",
  sub: "[Resumo com dado comprovado]",
  img: ["Abrasel"],
  leadSource: { label: "Segundo a Abrasel,", url: "[URL da pesquisa]" },
  text: ["[Dado e sua interpretação para o restaurante.]"],
  paragraphSources: [{ label: "De acordo com a Abrasel,", url: "[URL da pesquisa]" }],
  viz: [],
  recs: ["[Recomendação prática]"],
  fontes: [{ n: "[Título da pesquisa]", url: "[URL da pesquisa]", d: "[Ano e detalhe do indicador]" }]
}
```

`cat` corresponde ao `id` de uma categoria existente em `CATS`. `tags` alimenta a recomendação. `paragraphSources` acompanha a ordem dos parágrafos em `text`. Use `viz: []` se o artigo não precisar de gráfico. Os tipos de visualização são `bars`, `stats`, `split`, `waffle`, `rank`, `week` e `table` (tabela com `head` e `rows`); copie um exemplo do próprio arquivo para manter a estrutura correta. Os links devem ser URLs reais. A lista `SOON` é para itens ainda não publicados; ao publicar, retire o objeto dela e adicione o artigo completo em `ART`.

Preserve o `id` ao editar um artigo, para não invalidar links e o histórico de leitura salvo no navegador.

### Logos das fontes
Salve a imagem em `mercado/assets/logos/` e cadastre em `LOGOS`, com o caminho relativo à pasta `mercado/`:

```js
"Minha Fonte": { "name": "Minha Fonte", "url": "assets/logos/minha-fonte.png" }
```

No artigo, use `img: ["Minha Fonte"]`. O layout mostra até duas imagens. Se uma imagem não carregar, o nome da instituição é exibido. As imagens Harmo e IBGE ainda usam endereços externos.

### Foto de abertura
Fotografia principal: Hanson Lu / Unsplash, https://unsplash.com/photos/low-angle-photography-of-buldings-ac_QmQkI5zA . A URL está em `mercado/styles.css`, na regra `.hero-visual::before`. A foto principal depende de internet; `mercado/assets/predios-referencia.jpg` é o recorte local usado como alternativa.

## Análise de Público-Alvo
Os textos e números ficam em `publico-alvo/index.html`. As explicações dos gráficos estão nos atributos `data-tt` (título) e `data-tip` (texto) de cada barra, faixa ou item; as explicações dos indicadores ficam no bloco `.more` de cada `.fig`. O gráfico de fatores de escolha e o calendário semanal são montados em `publico-alvo/publico-alvo.js` (constantes `F`, `rows`, `why` e `daySum`).

A página "Sobre a pesquisa" de cada seção (metodologia, fontes e como ler os números) fica nos blocos `<section class="about">`, abertos pelo link "Saiba mais" do menu de tópicos.

Fonte do conteúdo: apresentação "Análise de Público Alvo Cantinex" e dossiês de público-alvo do projeto (dezembro de 2026).
