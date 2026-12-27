# Como contribuir com o LuwiCheats

Obrigado por querer melhorar um cheatsheet. O fluxo é o padrão de projeto open-source:

1. Faça um fork do repositório.
2. Crie uma branch descritiva: `git checkout -b docs/react-hooks` ou `feat/cheatsheet-svelte`.
3. Para um cheatsheet novo, copie `templates/cheatsheet.mdx` para `src/content/cheatsheets/<slug>.mdx` e preencha.
4. Para corrigir um existente, edite só o `.mdx` dele.
5. Rode `npm install` e `npm run build`. Se o frontmatter estiver errado, o build falha e aponta o campo.
6. Abra o pull request explicando o que mudou e, se for conteúdo técnico novo, cite a documentação oficial.

## Convenções de escrita

- Português brasileiro, direto, pensado para consulta rápida.
- Mantenha as seis seções padrão: visão geral, conceitos que o mercado pede, sintaxe e comandos, exemplos, armadilhas e checklist.
- Código de exemplo precisa funcionar. Teste antes de enviar.
- Nada de copiar texto de documentação ou de outro site. Escreva com suas palavras e linke a fonte.
- Um assunto por pull request. Correção de digitação não precisa de issue antes.
- Atualize `updatedAt` e adicione seu usuário em `contributors` ao editar um cheatsheet.

## Frontmatter

```yaml
---
title: "React"
slug: "react"
category: "Frontend"
level: "Intermediário"
description: "Hooks, estado, efeitos e padrões que caem em vaga e entrevista."
tags: [hooks, componentes, estado]
updatedAt: 2026-12-22
contributors: [seu-usuario]
---
```

`level` aceita apenas `Iniciante`, `Intermediário` ou `Avançado`.

## Traduzir um cheatsheet (English / Español)

1. Copie `src/content/cheatsheets/<slug>.mdx` para `src/content/cheatsheets/en/<slug>.mdx` ou `src/content/cheatsheets/es/<slug>.mdx`.
2. Mantenha o mesmo `slug`, adicione `locale: "en"` ou `locale: "es"` e use o nível no idioma (`Beginner`/`Intermediate`/`Advanced` ou `Principiante`/`Intermedio`/`Avanzado`).
3. Traduza título, descrição, categoria e corpo. Código e comandos não mudam; comentários do código podem ser traduzidos.
4. Rode `npm run check` e `npm run build` e abra o pull request. Um cheatsheet traduzido por PR.

## Mensagens de commit (Conventional Commits)

Este projeto usa [Conventional Commits](https://www.conventionalcommits.org/pt-br/), validados automaticamente pelo Husky + Commitlint no hook `commit-msg`: se a mensagem estiver fora do padrão, o commit é barrado. O hook é ativado sozinho ao rodar `npm install` (script `prepare`).

Formato: `tipo(escopo opcional): descrição curta no imperativo`

Tipos mais usados aqui:

- `feat:` funcionalidade nova (ex.: `feat: seletor de idioma PT/EN/ES`)
- `fix:` correção (ex.: `fix: corrige listas colapsadas dos cheatsheets`)
- `docs:` conteúdo/documentação (ex.: `docs: adiciona cheatsheet de Redis`)
- `chore:` manutenção, dependências e ferramentas
- `ci:` workflows do GitHub Actions
- `refactor:`, `style:`, `test:`, `build:`, `perf:` conforme o caso

Exemplos com escopo: `docs(react): atualiza exemplos de hooks`, `fix(i18n): corrige link do seletor de idioma`.
