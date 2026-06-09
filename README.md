# Avaliação do Segundo Bimestre - Codificar Aplicação usando API REST que implementa CRUD de uma Tabela em Banco de Dados MySQL

**Turma:** 2ADS

**Aluno:** Daniel Batista

## Descrição

Este projeto consiste em uma aplicação desenvolvida com Node.js, Express, Knex.js e MySQL, utilizando o padrão de API REST para implementar as operações básicas de CRUD (Create, Read, Update e Delete).

A aplicação permite o gerenciamento de atividades, possibilitando:

* Cadastrar novas atividades;
* Listar todas as atividades cadastradas;
* Buscar uma atividade pelo ID;
* Atualizar informações de uma atividade;
* Excluir atividades;
* Definir o status da atividade como "a fazer" ou "feito".

Além da API, o projeto possui uma interface web simples para facilitar os testes das funcionalidades.

## Repositório

GitHub:

```txt
https://github.com/batistadaniel/atividade_final_js_crud_api.git
```

## Como Executar o Projeto

### 1. Clonar ou baixar o projeto

Clone o repositório:

```bash
git clone https://github.com/batistadaniel/atividade_final_js_crud_api.git
```

Ou faça o download do arquivo ZIP pelo GitHub.

### 2. Instalar as dependências

Abra o terminal na pasta do projeto e execute:

```bash
npm install
```

ou

```bash
npm i
```

Este comando instalará todas as dependências necessárias definidas no arquivo `package.json`.

### 3. Criar o banco de dados

Abra o MySQL Workbench e execute:

```sql
CREATE DATABASE db_atividades;
USE db_atividades;
```

### 4. Criar o arquivo .env

Na raiz do projeto, crie um arquivo chamado `.env` com conteúdo semelhante ao exemplo abaixo:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=db_atividades
DB_PORT=3306

PORT=3000
```

Preencha os valores de acordo com a configuração do seu MySQL.

### 5. Executar as migrations

Para criar as tabelas do banco de dados, execute:

```bash
npx knex migrate:latest
```

### 6. Executar as seeds

Para inserir registros de exemplo:

```bash
npx knex seed:run
```

### 7. Iniciar a aplicação

Execute:

```bash
npm run dev
```

Se tudo estiver correto, a aplicação estará disponível em:

```txt
http://localhost:3000
```

## Tecnologias Utilizadas

* Node.js
* Express
* Knex.js
* MySQL
* dotenv
* cors
* nodemon
* HTML
* CSS
* JavaScript

## Objetivo

Este projeto foi desenvolvido como atividade avaliativa do segundo bimestre, com o objetivo de aplicar conceitos de desenvolvimento back-end, APIs REST, integração com banco de dados MySQL e operações CRUD.
