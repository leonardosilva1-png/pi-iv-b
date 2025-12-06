# Garden.ia API

Bem-vindo ao projeto **Garden.ia**, uma API para gerenciar um catálogo de plantas. Este projeto utiliza Node.js, Express e PostgreSQL para fornecer uma aplicação robusta e escalável.

## Índice
- [Instalação](#instalação)
- [Configuração](#configuração)
- [Endpoints](#endpoints)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Tecnologias Utilizadas](#tecnologias-utilizadas)

---

## Instalação

1. Clone o repositório:
   ```bash
   git clone <URL_DO_REPOSITORIO>
   ```

2. Navegue até o diretório do projeto:
   ```bash
   cd pi-iv-b
   ```

3. Instale as dependências:
   ```bash
   npm install
   ```

4. Configure o banco de dados utilizando o arquivo `create.sql` e o `docker-compose.yml`:
   ```bash
   docker-compose up -d
   ```

5. Inicie o servidor:
   ```bash
   npm start
   ```

---

## Configuração

Certifique-se de que o banco de dados PostgreSQL está configurado corretamente. O arquivo `docker-compose.yml` já define as credenciais padrão:

- **Usuário:** `admin`
- **Senha:** `asdmin`
- **Banco de Dados:** `gardenia`

O arquivo `create.sql` contém o script para criar a tabela `plants`.

---

## Endpoints

### **GET /**
- **Descrição:** Renderiza a página inicial.
- **Resposta:** HTML da página inicial.

### **GET /api/plants**
- **Descrição:** Retorna todas as plantas ou realiza uma busca por nome comum ou científico.
- **Query Params:**
  - `q` (opcional): Nome comum ou científico para busca.
- **Exemplo de Resposta:**
  ```json
  [
    {
      "id": 1,
      "common_name": "Rosa",
      "scientific_name": "Rosa rubiginosa"
    }
  ]
  ```

### **POST /api/plants**
- **Descrição:** Cria uma nova planta.
- **Body:**
  ```json
  {
    "common_name": "Rosa",
    "scientific_name": "Rosa rubiginosa"
  }
  ```
- **Exemplo de Resposta:**
  ```json
  {
    "message": "Planta criada com sucesso!"
  }
  ```

### **PUT /api/plants/:id**
- **Descrição:** Atualiza os dados de uma planta existente.
- **Parâmetros de Rota:**
  - `id`: ID da planta a ser atualizada.
- **Body:**
  ```json
  {
    "common_name": "Rosa",
    "scientific_name": "Rosa gallica"
  }
  ```
- **Exemplo de Resposta:**
  ```json
  {
    "plant": 1
  }
  ```

### **DELETE /api/plants/:id**
- **Descrição:** Remove uma planta pelo ID.
- **Parâmetros de Rota:**
  - `id`: ID da planta a ser removida.
- **Exemplo de Resposta:**
  ```json
  {
    "message": "Planta deletada com sucesso!"
  }
  ```

---

## Estrutura do Projeto

```
pi-iv-b/
├── controllers/
│   └── plants.controller.js
├── db/
│   ├── connection.js
│   └── pool.js
├── middlewares/
│   └── plants.middleware.js
├── models/
│   └── plants.model.js
├── utils/
│   └── index.js
├── views/
│   └── plants.ejs
├── create.sql
├── docker-compose.yml
├── Dockerfile
├── index.js
├── package.json
└── README.md
```

---

## Tecnologias Utilizadas

- **Node.js**: Ambiente de execução JavaScript.
- **Express**: Framework web para Node.js.
- **PostgreSQL**: Banco de dados relacional.
- **Docker**: Containerização do banco de dados.
- **EJS**: Template engine para renderização de páginas HTML.

---

## Contato

Para dúvidas ou sugestões, entre em contato pelo e-mail: `leonardo.silva1@sou.ucpel.edu.br`.