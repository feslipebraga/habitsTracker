# Habits Tracker

Aplicação full stack para gerenciar hábitos, com interface em React e API REST em Node.js. Os dados ficam salvos em um banco SQLite.

> **Em desenvolvimento.** Veja os [próximos passos](#roadmap).

<p align="center">
  <img src="docs/tela-inicial.png" alt="Tela inicial sem hábitos cadastrados" width="60%">
</p>
<p align="center">
  <img src="docs/lista-de-habitos.png" alt="Lista com três hábitos cadastrados" width="47.5%">
  <img src="docs/editar-habito.png" alt="Edição do nome de um hábito na lista" width="48.5%">
</p>

## Funcionalidades

- Criar, listar, editar e excluir hábitos pela interface
- Validação dos dados recebidos, com mensagens de erro na tela
- Testes automatizados da API, com um banco separado em memória

## Tecnologias

- **Front-end:** React, TypeScript, Vite
- **Back-end:** Node.js, Express, TypeScript, Zod
- **Banco de dados:** SQLite (better-sqlite3)
- **Testes:** Vitest, Supertest

## Como rodar

Você precisa do [Node.js](https://nodejs.org) 22.12 ou superior (versão LTS).

Clone o repositório:

```bash
git clone https://github.com/feslipebraga/habitsTracker.git
cd habitsTracker
```

Inicie o back-end:

```bash
cd backend
npm install
npm run dev
```

Em outro terminal, a partir da raiz do projeto, inicie o front-end:

```bash
cd frontend
npm install
npm run dev
```

Acesse http://localhost:5173. A API roda em http://localhost:3001, e o banco `habits.db` é criado automaticamente na primeira execução.

## Testes

```bash
cd backend
npm test
```

## Rotas da API

| Método | Rota | Descrição | Sucesso | Erros |
| --- | --- | --- | --- | --- |
| `GET` | `/habits` | Lista todos os hábitos | 200 | |
| `GET` | `/habits/:id` | Busca um hábito | 200 | 404 |
| `POST` | `/habits` | Cria um hábito | 201 | 400 |
| `PUT` | `/habits/:id` | Atualiza o nome de um hábito | 200 | 400, 404 |
| `DELETE` | `/habits/:id` | Exclui um hábito | 204 | 404 |

`POST` e `PUT` recebem um JSON com o nome do hábito:

```json
{ "name": "Ler 10 páginas" }
```

## Estrutura

```text
backend/
  src/
    app.ts         rotas e tratamento de erros
    app.test.ts    testes da API
    db.ts          conexão com o banco e criação da tabela
    index.ts       inicialização do servidor
    schemas.ts     validação com Zod
frontend/
  src/
    App.tsx        tela principal e chamadas à API
    components/    componentes da interface
    types.ts       tipos compartilhados no front-end
```

## Roadmap

- [x] API REST com validação e testes
- [x] Criar, listar, editar e excluir hábitos na interface do usuário
- [x] Estilizar a interface
- [ ] Marcar um hábito como feito no dia
- [ ] Mostrar a sequência de dias seguidos
- [ ] Mostrar o histórico em um calendário 
- [ ] Publicar a aplicação

## Autor

Felipe Braga · [LinkedIn](https://www.linkedin.com/in/feslipebraga) · [GitHub](https://github.com/feslipebraga)
