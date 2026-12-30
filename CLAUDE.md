# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Rastreador de hábitos full stack. Visão geral, rotas da API e roadmap: @README.md

## Como trabalhar neste projeto

O objetivo é aprender: quem escreve o código é o Felipe.

- Explique o conceito, mostre um exemplo pequeno e deixe a parte seguinte como exercício. Só implemente a solução inteira quando ele pedir.
- Ao revisar, rode o código e os testes antes de responder e explique o motivo de cada ajuste.
- Avance uma etapa do roadmap por vez.
- Converse em português.
- Ao final de cada sessão, sugira de 1 a 3 melhorias concretas, no código ou no aprendizado, com o motivo e por onde começar. Baseie-se no que foi feito na sessão e não as implemente sem ele pedir.

## Comandos

`backend/` e `frontend/` são projetos npm independentes; não há `package.json` na raiz. Rode os comandos dentro da pasta de cada um.

Backend:

```bash
npm run dev                          # API em http://localhost:3001
npm run typecheck
npm test -- --run                    # todos os testes, uma vez (sem --run fica em modo watch)
npm test -- --run -t "PUT /habits"   # só os testes cujo nome contém o texto
```

Frontend:

```bash
npm run dev      # http://localhost:5173, precisa da API ligada
npm run lint
npm run build    # também verifica os tipos
```

O backend não tem lint, e o frontend não tem testes.

## Arquitetura

- `backend/src/app.ts` monta e exporta o app; `index.ts` só abre a porta. Os testes importam `app` com Supertest, sem ligar o servidor.
- Em `app.ts`, rotas novas entram antes do middleware de 404 e do `errorHandler`, que precisam continuar por último.
- No desenvolvimento, o frontend chama a API por caminho relativo (`/habits`), e o proxy em `frontend/vite.config.ts` repassa para a porta 3001. Uma rota com outro prefixo precisa ser adicionada ao proxy. Não há CORS configurado.
- Com a API desligada, o proxy responde 502 sem JSON: `res.json()` lança erro, mas o `fetch` não.
- O estado dos hábitos e as chamadas à API ficam em `App.tsx`; os componentes recebem dados e callbacks por props.

## Banco de dados

- SQL direto com `better-sqlite3`, sem ORM. Passe valores sempre por `?`.
- Não há migrações: `db.ts` usa `CREATE TABLE IF NOT EXISTS`, então mudar as colunas ali não altera um `habits.db` que já existe.
- Os testes apagam a tabela `habits` antes de cada caso. `vitest.config.ts` define `DB_PATH=:memory:`, e uma trava em `app.test.ts` interrompe a execução sem isso. Mantenha as duas: sem elas, os testes apagam os dados reais.

## Convenções

- Código, commits, branches e mensagens de erro da API em inglês; textos da interface e README em português. O frontend escolhe a mensagem pelo status, sem exibir o `error` da API.
- Imports relativos no backend terminam em `.js`, mesmo para arquivos `.ts` (módulos `NodeNext`). No frontend, a extensão não é necessária.
- Entrada da API é validada com `safeParse` dos schemas em `backend/src/schemas.ts`.
- Rota nova precisa de teste para o caso de sucesso e para cada erro tratado. Em PUT e DELETE, confirme o efeito com um GET.
- Commits pequenos no padrão Conventional Commits (`feat:`, `fix:`, `test:`, `style:`, `docs:`).
- Uma branch `feat/<nome>` por etapa, criada a partir da `main`.
