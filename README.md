# 🚀 API de Usuários

API REST desenvolvida com Node.js, Express e MongoDB para gerenciamento de usuários.

O projeto foi criado com o objetivo de praticar conceitos de backend, incluindo construção de APIs REST, integração com banco de dados NoSQL e aplicação de boas práticas de desenvolvimento e segurança.

## 🧠 Tecnologias utilizadas

- Node.js
- Express
- MongoDB
- Mongoose
- Dotenv

## 📌 Funcionalidades

- Criar usuário
- Listar usuários
- Atualizar usuário
- Deletar usuário

## 🔗 Endpoints da API

### 📥 Criar usuário
POST `/usuarios`

### 📤 Listar usuários
GET `/usuarios`

### ✏️ Atualizar usuário
PUT `/usuarios/:id`

### ❌ Deletar usuário
DELETE `/usuarios/:id`

## 🌐 Deploy 
A API está disponível na Render: 

👉 https://api-usuarios-node-g982.onrender.com/usuarios

## 🔄 Integração com Front-End
Esse Back-End é consumido pelo Front-End do projeto:

🔗 **Repositório Front-End**: [GitHub](https://github.com/goncalvesjv2/usuarios-web)

🌐 **Deploy Front-End**: [Vercel](https://usuarios-web.vercel.app/)

## ⚙️ Como rodar o projeto

### 1. Clonar o repositório

```bash
git clone https://github.com/goncalvesjv2/api-usuarios-node.git
```

### 2. Entrar na pasta

```bash
cd api-usuarios-node
```

###  3. Abrir no VS Code
```bash
code .
```

### 4. Instalar dependências

```bash
npm install
```

### 5. Configurar variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
MONGO_URL=sua_configuracao_do_mongodb
```

### 6. Rodar o servidor

```bash
node index.js
```

## 🧪 Como testar

Você pode utilizar:

- Thunder Client (VS Code)
- Postman
- Insomnia

## 🔐 Segurança

Este projeto utiliza variáveis de ambiente com **dotenv** para proteger informações sensíveis, como a conexão com o banco de dados.
O arquivo `.env` não é versionado no GitHub, garantindo maior segurança.