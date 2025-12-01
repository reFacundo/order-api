# Order API – Gerenciamento de Pedidos

Esta é uma API desenvolvida em **Node.js + Express + MongoDB** para gerenciar pedidos.  
A API permite **criar, consultar, listar, atualizar e deletar** pedidos, atendendo ao desafio proposto.

---

## 🚀 Tecnologias utilizadas

- Node.js
- Express
- MongoDB
- Mongoose
- Dotenv
- Nodemon (opcional)

---

## 📁 Estrutura do Projeto

order-api/
│── src/
│ ├── controllers/
│ │ └── orderController.js
│ ├── routes/
│ │ └── orderRoutes.js
│ ├── models/
│ │ └── Order.js
│ ├── config/
│ │ └── db.js
│ └── app.js
│── .env
│── package.json
│── README.md

---

## ⚙️ Instalação e execução

### 1️⃣ Clonar o repositório

git clone https://github.com/seu-usuario/order-api.git
cd order-api

### 2️⃣ Instalar dependências

npm install

---

## 🗄️ Configuração do banco de dados (MongoDB)

A API requer um banco MongoDB rodando: local, Docker ou Atlas.

### 🔵 MongoDB local

Instalar Community Server e testar:
mongosh

### 🐳 Docker

docker run -d --name mongodb -p 27017:27017 mongo

### ☁️ MongoDB Atlas

Configurar string de conexão no .env:
MONGO_URI=...

---

## 🧪 Rodando a API

Com nodemon:
npx nodemon src/app.js

Sem nodemon:
node src/app.js

Saída esperada:
MongoDB conectado!
API rodando na porta 3000

---

# Endpoints

POST /order  
GET /order/:id  
GET /order/list/all  
PUT /order/:id  
DELETE /order/:id

---

## Transformação dos dados

Entrada:
{
"numeroPedido": "...",
"valorTotal": 10000,
"items": [...]
}

Saída transformada:
{
"orderId": "...",
"value": 10000,
"items": [...]
}

---

## ✔️ Status HTTP

201 Criado  
200 Sucesso  
404 Não encontrado  
500 Erro

---

## Autor

Desenvolvido por Ruan Facundo
