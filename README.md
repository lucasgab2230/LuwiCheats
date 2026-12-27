# LuwiCheats

LuwiCheats é uma biblioteca aberta de cheatsheets sobre programação, ferramentas, arquitetura, infraestrutura e inteligência artificial. O projeto reúne referências rápidas em português brasileiro para consulta no dia a dia, estudos e entrevistas técnicas.

O conteúdo é organizado em páginas individuais geradas pelo Astro a partir de arquivos MDX. Cada cheatsheet apresenta visão geral, conceitos, sintaxe e comandos, exemplos práticos, armadilhas comuns, níveis de conhecimento e checklist de produção ou entrevista.

## Funcionalidades

- Mais de 100 cheatsheets organizados por tecnologia e área.
- Busca por título, categoria, descrição e tags.
- Filtro por categoria.
- Navegação rápida entre conceitos e exemplos.
- Tema claro e tema escuro.
- Conteúdo em português brasileiro, com seletor de idioma Português / English / Español no cabeçalho. As rotas `/en/` e `/es/` mostram a interface traduzida e, enquanto um cheatsheet não é traduzido, exibem a versão em português com aviso.
- Exemplos individuais com nome para conceitos de mercado e para cada nível básico, intermediário e avançado.
- Geração de uma página estática com pesquisa local via Pagefind.
- Deploy automatizado no GitHub Pages.

## Tecnologias

- Astro 5
- MDX
- TypeScript
- CSS puro
- Pagefind
- GitHub Actions
- GitHub Pages

## Como executar

Requisitos:

- Node.js 22 ou superior
- npm

```bash
npm install
npm run dev
```

O servidor de desenvolvimento fica disponível em `http://localhost:4321` por padrão.

## Comandos disponíveis

| Comando | Resultado |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run check` | Valida Astro, TypeScript e conteúdo MDX |
| `npm run build` | Gera o site estático em `dist/` e cria o índice Pagefind |
| `npm run preview` | Serva localmente a versão gerada |

## Estrutura do projeto

```text
src/
├── components/mdx/       Componentes reutilizáveis usados nos cheatsheets
├── content/cheatsheets/  Conteúdo principal em arquivos MDX
├── layouts/              Estruturas da página principal e das referências
├── pages/                Páginas do catálogo e geração das rotas MDX
└── styles/               Tokens, estilos gerais, tipografia e código
templates/
└── cheatsheet.mdx        Modelo para criar uma nova referência
public/                   Arquivos públicos, como favicon e robots.txt
.github/workflows/        Build, validação e deploy no GitHub Pages
```

## Criar ou atualizar um cheatsheet

Copie o modelo para o diretório de conteúdo:

```bash
cp templates/cheatsheet.mdx src/content/cheatsheets/nome-da-tecnologia.mdx
```

Preencha o frontmatter e mantenha as seções padrão:

```yaml
---
title: "Nome da tecnologia"
slug: "nome-da-tecnologia"
category: "Categoria"
level: "Intermediário"
description: "Descrição curta da referência."
tags: [tag1, tag2, tag3]
updatedAt: 2026-12-25
contributors: [seu-usuario]
---
```

Os níveis aceitos são `Iniciante`, `Intermediário` e `Avançado`.

Cada tópico deve ter um nome claro e um exemplo individual diretamente relacionado ao conceito. Para exemplos novos ou modificados, valide o código antes de enviar o conteúdo.

## Idiomas e traduções

O português é o idioma principal e fica na raiz (`/cheatsheets/react/`). Inglês e espanhol ficam em `/en/cheatsheets/react/` e `/es/cheatsheets/react/`, e o seletor no cabeçalho mantém você na mesma página.

Para traduzir um cheatsheet, copie o arquivo em português para `src/content/cheatsheets/en/<slug>.mdx` ou `src/content/cheatsheets/es/<slug>.mdx`, mantenha o mesmo `slug`, defina `locale: "en"` ou `locale: "es"` no frontmatter e traduza o conteúdo. Modelos: `templates/cheatsheet.en.mdx` e `templates/cheatsheet.es.mdx`. Enquanto a tradução não existe, a página mostra o texto em português com um aviso e o card ganha o selo `PT`.

## Contribuição

Consulte `CONTRIBUTING.md` para conhecer as convenções de escrita, o frontmatter obrigatório e o fluxo de contribuição.

Antes de abrir um pull request, execute:

```bash
npm run check
npm run build
```
