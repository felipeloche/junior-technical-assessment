# Documentação da API

## Introdução

Esta é a documentação da API REST do sistema de gerenciamento de estoque. A API foi construída utilizando:

- **Framework:** Next.js 16 (App Router)
- **Runtime:** Node.js
- **Banco de Dados:** PostgreSQL
- **ORM:** Prisma 7.2.0
- **Validação:** Zod 4.3.5

**Base URL:** `http://localhost:3000/api`

Todos os endpoints retornam dados no formato JSON e utilizam o padrão RESTful.

---

## Formato de Respostas e Erros

### Respostas de Sucesso

As respostas de sucesso seguem o formato JSON padrão:

```json
{
  "id": "1",
  "nome": "Limpeza e Higienização",
  "descricao": "Produtos para limpeza e higienização de ambientes",
  "criado_em": "2026-01-20T10:30:00.000Z"
}
```

Para listagens, retorna um array:

```json
[
  { "id": "1", "nome": "Item 1" },
  { "id": "2", "nome": "Item 2" }
]
```

### Respostas de Erro

Erros retornam um objeto com a propriedade `error`:

```json
{
  "error": "Mensagem descritiva do erro"
}
```

### Status Codes HTTP

| Código | Significado |
|--------|-------------|
| `200` | Sucesso (GET, PUT, DELETE) |
| `201` | Recurso criado com sucesso (POST) |
| `400` | Requisição inválida (dados incorretos, validação falhou) |
| `404` | Recurso não encontrado |
| `500` | Erro interno do servidor |
| `501` | Funcionalidade não implementada |

---

## Endpoints - Categorias

### Listar Todas as Categorias

**GET** `/api/categorias`

Retorna a lista completa de categorias cadastradas.

**Exemplo de request:**
```bash
curl http://localhost:3000/api/categorias
```

**Exemplo de response (200):**
```json
[
  {
    "id": "1",
    "nome": "Limpeza e Higienização",
  "descricao": "Produtos para limpeza e higienização de ambientes",
    "criado_em": "2026-01-20T10:30:00.000Z"
  },
  {
    "id": "2",
    "nome": "Utensílios de Limpeza",
    "descricao": "Materiais e utensílios para limpeza",
    "criado_em": "2026-01-21T14:20:00.000Z"
  }
]
```

---

### Buscar Categoria por ID

**GET** `/api/categorias/[id]`

Retorna uma categoria específica pelo ID.

**Parâmetros:**
- `id` (path) - ID da categoria

**Exemplo de request:**
```bash
curl http://localhost:3000/api/categorias/1
```

**Exemplo de response (200):**
```json
{
  "id": "1",
  "nome": "Limpeza e Higienização",
  "descricao": "Produtos para limpeza e higienização de ambientes",
  "criado_em": "2026-01-20T10:30:00.000Z"
}
```

**Exemplo de erro (404):**
```json
{
  "error": "Categoria não encontrada"
}
```

---

### Criar Nova Categoria

**POST** `/api/categorias`

Cria uma nova categoria no sistema.

**Body (JSON):**
```json
{
  "nome": "Não Pereciveis",
  "descricao": "Não tem validade"
}
```

**Campos:**
- `nome` (obrigatório, string) - Nome da categoria
- `descricao` (opcional, string) - Descrição da categoria

**Exemplo de request:**
```bash
curl -X POST http://localhost:3000/api/categorias \
  -H "Content-Type: application/json" \
  -d '{"nome":"Não pereciveis","descricao":"Não tem validade"}'
```

**Exemplo de response (201):**
```json
{
  "id": "3",
  "nome": "Não Pereciveis",
  "descricao": "Não tem validade",
  "criado_em": "2026-01-24T09:15:00.000Z"
}
```

**Exemplo de erro (400):**
```json
{
  "error": "Nome é obrigatório"
}
```

---

### Atualizar Categoria

**PUT** `/api/categorias/[id]`

Atualiza os dados de uma categoria existente.

**Parâmetros:**
- `id` (path) - ID da categoria

**Body (JSON):**
```json
{
  "nome": "Consumíveis de Limpeza",
  "descricao": "Produtos consumíveis para limpeza diária"
}
```

**Exemplo de request:**
```bash
curl -X PUT http://localhost:3000/api/categorias/1 \
  -H "Content-Type: application/json" \
  -d '{"nome":"Consumíveis de Limpeza","descricao":"Produtos consumíveis para limpeza diária"}'
```

**Exemplo de response (200):**
```json
{
  "id": "1",
  "nome": "Consumíveis de Limpeza",
  "descricao": "Produtos consumíveis para limpeza diária",
  "criado_em": "2026-01-20T10:30:00.000Z"
}
```

---

### Deletar Categoria

**DELETE** `/api/categorias/[id]`

Remove uma categoria do sistema.

**Parâmetros:**
- `id` (path) - ID da categoria

**Exemplo de request:**
```bash
curl -X DELETE http://localhost:3000/api/categorias/3
```

**Exemplo de response (200):**
```json
{
  "message": "Categoria deletada com sucesso"
}
```

**Exemplo de erro (404):**
```json
{
  "error": "Categoria não encontrada"
}
```

---

## Endpoints - Produtos

### Listar Todos os Produtos

**GET** `/api/produtos`

Retorna a lista completa de produtos com suas categorias e informações de estoque.

**Exemplo de request:**
```bash
curl http://localhost:3000/api/produtos
```

**Exemplo de response (200):**
```json
[
  {
    "id": "1",
    "nome": "Detergente Líquido 500ml",
    "sku": "LIM-001",
    "descricao": null,
    "marca": "Ypê",
    "categoria_id": "1",
    "estoque_minimo": 10,
    "criado_em": "2026-01-20T11:00:00.000Z",
    "categorias": {
      "id": "1",
      "nome": "Limpeza e Higienização",
      "descricao": "Produtos para limpeza e higienização de ambientes"
    },
    "estoque": [
      {
        "id": "1",
        "produto_id": "1",
        "quantidade": 45,
        "atualizado_em": "2026-01-24T08:30:00.000Z"
      }
    ]
  },
  {
    "id": "4",
    "nome": "Vassoura de Pelo Sintético",
    "sku": "UTI-001",
    "descricao": null,
    "marca": "Bettanin",
    "categoria_id": "2",
    "estoque_minimo": 2,
    "criado_em": "2026-01-21T09:00:00.000Z",
    "categorias": {
      "id": "2",
      "nome": "Utensílios de Limpeza",
      "descricao": "Materiais e utensílios utilizados para limpeza"
    },
    "estoque": []
  }
]
```

---

### Buscar Produto por ID

**GET** `/api/produtos/[id]`

Retorna um produto específico pelo ID, incluindo categoria e estoque.

**Parâmetros:**
- `id` (path) - ID do produto

**Exemplo de request:**
```bash
curl http://localhost:3000/api/produtos/1
```

**Exemplo de response (200):**
```json
{
  "id": "1",
  "nome": "Detergente Líquido 500ml",
  "sku": "LIM-001",
  "descricao": null,
  "marca": "Ypê",
  "categoria_id": "1",
  "estoque_minimo": 10,
  "criado_em": "2026-01-20T11:00:00.000Z",
  "categorias": {
    "id": "1",
    "nome": "Limpeza e Higienização",
    "descricao": "Produtos para limpeza e higienização de ambientes"
  },
  "estoque": [
    {
      "id": "1",
      "produto_id": "1",
      "quantidade": 45,
      "atualizado_em": "2026-01-24T08:30:00.000Z"
    }
  ]
}
```

**Exemplo de erro (404):**
```json
{
  "error": "Produto não encontrado"
}
```

---

### Criar Novo Produto

**POST** `/api/produtos`

Cria um novo produto no sistema.

**Body (JSON):**
```json
{
  "nome": "Desinfetante Lavanda 2L",
  "sku": "LIM-004",
  "descricao": "Desinfetante concentrado aroma lavanda",
  "marca": "Veja",
  "categoria_id": "1",
  "estoque_minimo": 8
}
```

**Campos:**
- `nome` (obrigatório, string) - Nome do produto
- `sku` (obrigatório, string) - Código SKU único
- `descricao` (opcional, string) - Descrição do produto
- `marca` (opcional, string) - Marca do produto
- `categoria_id` (obrigatório, string/number) - ID da categoria
- `estoque_minimo` (opcional, number) - Quantidade mínima em estoque

**Exemplo de request:**
```bash
curl -X POST http://localhost:3000/api/produtos \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "Desinfetante Lavanda 2L",
    "sku": "LIM-004",
    "descricao": "Desinfetante concentrado aroma lavanda",
    "marca": "Veja",
    "categoria_id": "1",
    "estoque_minimo": 8
  }'
```

**Exemplo de response (201):**
```json
{
  "id": "10",
  "nome": "Desinfetante Lavanda 2L",
  "sku": "LIM-004",
  "descricao": "Desinfetante concentrado aroma lavanda",
  "marca": "Veja",
  "categoria_id": "1",
  "estoque_minimo": 8,
  "criado_em": "2026-01-24T10:00:00.000Z"
}
```

**Exemplo de erro (400):**
```json
{
  "error": "SKU já está em uso"
}
```

---

### Atualizar Produto

**PUT** `/api/produtos/[id]`

Atualiza os dados de um produto existente.

**Parâmetros:**
- `id` (path) - ID do produto

**Body (JSON):**
```json
{
  "nome": "Detergente Líquido 500ml - Limão",
  "descricao": "Detergente concentrado aroma limão",
  "estoque_minimo": 15
}
```

**Exemplo de request:**
```bash
curl -X PUT http://localhost:3000/api/produtos/1 \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "Detergente Líquido 500ml - Limão",
    "descricao": "Detergente concentrado aroma limão",
    "estoque_minimo": 15
  }'
```

**Exemplo de response (200):**
```json
{
  "id": "1",
  "nome": "Detergente Líquido 500ml - Limão",
  "sku": "LIM-001",
  "descricao": "Detergente concentrado aroma limão",
  "marca": "Ypê",
  "categoria_id": "1",
  "estoque_minimo": 15,
  "criado_em": "2026-01-20T11:00:00.000Z"
}
```

---

### Deletar Produto

**DELETE** `/api/produtos/[id]`

Remove um produto do sistema.

**Parâmetros:**
- `id` (path) - ID do produto

**Exemplo de request:**
```bash
curl -X DELETE http://localhost:3000/api/produtos/10
```

**Exemplo de response (200):**
```json
{
  "message": "Produto deletado com sucesso"
}
```

**Exemplo de erro (404):**
```json
{
  "error": "Produto não encontrado"
}
```

---

## Endpoints - Estoque

### Listar Estado Atual do Estoque

**GET** `/api/estoque`

Retorna o estado atual do estoque de todos os produtos, incluindo informações detalhadas do produto e categoria.

**Exemplo de request:**
```bash
curl http://localhost:3000/api/estoque
```

**Exemplo de response (200):**
```json
[
  {
    "id": "1",
    "produto_id": "1",
    "quantidade": 45,
    "atualizado_em": "2026-01-24T08:30:00.000Z",
    "produtos": {
      "id": "1",
      "nome": "Detergente Líquido 500ml",
      "sku": "LIM-001",
      "descricao": null,
      "marca": "Ypê",
      "estoque_minimo": 10,
      "categorias": {
        "id": "1",
        "nome": "Limpeza e Higienização"
      }
    }
  },
  {
    "id": "4",
    "produto_id": "4",
    "quantidade": 8,
    "atualizado_em": "2026-01-23T15:20:00.000Z",
    "produtos": {
      "id": "4",
      "nome": "Vassoura de Pelo Sintético",
      "sku": "UTI-001",
      "descricao": null,
      "marca": "Bettanin",
      "estoque_minimo": 2,
      "categorias": {
        "id": "2",
        "nome": "Utensílios de Limpeza"
      }
    }
  }
]
```

**Observação:** O estoque **não pode ser editado diretamente**. Alterações na quantidade são feitas exclusivamente através de movimentações (entrada/saída).

---

## Endpoints - Movimentações

### Listar Histórico de Movimentações

**GET** `/api/movimentacoes`

Retorna o histórico completo de movimentações de estoque. Suporta filtros opcionais por tipo, produto e período.

**Query Parameters (opcionais):**
- `tipo` (string) - Filtrar por tipo: `entrada` ou `saida`
- `produto_id` (string/number) - Filtrar por ID do produto
- `data_inicio` (string ISO 8601) - Data inicial do período (ex: `2026-01-20T00:00:00.000Z`)
- `data_fim` (string ISO 8601) - Data final do período (ex: `2026-01-24T23:59:59.999Z`)

**Exemplo de request (sem filtros):**
```bash
curl http://localhost:3000/api/movimentacoes
```

**Exemplo de request (com filtros):**
```bash
# Filtrar por tipo
curl "http://localhost:3000/api/movimentacoes?tipo=entrada"

# Filtrar por produto
curl "http://localhost:3000/api/movimentacoes?produto_id=1"

# Filtrar por período
curl "http://localhost:3000/api/movimentacoes?data_inicio=2026-01-20T00:00:00.000Z&data_fim=2026-01-24T23:59:59.999Z"

# Combinar múltiplos filtros
curl "http://localhost:3000/api/movimentacoes?tipo=saida&produto_id=1&data_inicio=2026-01-20T00:00:00.000Z"
```

**Exemplo de response (200):**
```json
[
  {
    "id": "1",
    "produto_id": "1",
    "quantidade": 50,
    "tipo": "entrada",
    "criado_em": "2026-01-20T12:00:00.000Z",
    "produtos": {
      "id": "1",
      "nome": "Detergente Líquido 500ml",
      "sku": "LIM-001"
    }
  },
  {
    "id": "2",
    "produto_id": "1",
    "quantidade": 5,
    "tipo": "saida",
    "criado_em": "2026-01-22T14:30:00.000Z",
    "produtos": {
      "id": "1",
      "nome": "Detergente Líquido 500ml",
      "sku": "LIM-001"
    }
  },
  {
    "id": "3",
    "produto_id": "7",
    "quantidade": 100,
    "tipo": "entrada",
    "criado_em": "2026-01-21T10:15:00.000Z",
    "produtos": {
      "id": "7",
      "nome": "Esponja de Aço multiuso",
      "sku": "CON-001"
    }
  }
]
```

---

### Registrar Nova Movimentação

**POST** `/api/movimentacoes`

Cria uma nova movimentação de estoque (entrada ou saída) e **atualiza automaticamente** a quantidade no estoque.

**Body (JSON):**
```json
{
  "produto_id": "1",
  "tipo": "entrada",
  "quantidade": 10
}
```

**Campos:**
- `produto_id` (obrigatório, string/number) - ID do produto
- `tipo` (obrigatório, string) - Tipo da movimentação: `entrada` ou `saida`
- `quantidade` (obrigatório, number) - Quantidade (deve ser maior que 0)

**Validações:**
- Produto deve existir no sistema
- Quantidade deve ser maior que zero
- Para movimentações de **saída**: a quantidade em estoque deve ser suficiente

---

#### Exemplo 1: Entrada de Estoque

Adiciona produtos ao estoque.

**Request:**
```bash
curl -X POST http://localhost:3000/api/movimentacoes \
  -H "Content-Type: application/json" \
  -d '{
    "produto_id": "1",
    "tipo": "entrada",
    "quantidade": 20
  }'
```

**Response (201):**
```json
{
  "id": "4",
  "produto_id": "1",
  "quantidade": 20,
  "tipo": "entrada",
  "criado_em": "2026-01-24T11:00:00.000Z",
  "produtos": {
    "id": "1",
    "nome": "Detergente Líquido 500ml",
    "sku": "LIM-001"
  }
}
```

**Efeito:** Estoque do produto ID 1 (Detergente) aumentou de 45 para 65 unidades.

---

#### Exemplo 2: Saída de Estoque (Sucesso)

Remove produtos do estoque (se houver quantidade suficiente).

**Request:**
```bash
curl -X POST http://localhost:3000/api/movimentacoes \
  -H "Content-Type: application/json" \
  -d '{
    "produto_id": "1",
    "tipo": "saida",
    "quantidade": 5
  }'
```

**Response (201):**
```json
{
  "id": "5",
  "produto_id": "1",
  "quantidade": 10,
  "tipo": "saida",
  "criado_em": "2026-01-24T11:15:00.000Z",
  "produtos": {
    "id": "1",
    "nome": "Detergente Líquido 500ml",
    "sku": "LIM-001"
  }
}
```

**Efeito:** Estoque do produto ID 1 (Detergente) diminuiu de 65 para 55 unidades.

---

#### Exemplo 3: Saída de Estoque (Erro - Estoque Insuficiente)

Tentativa de remover mais produtos do que há disponível no estoque.

**Request:**
```bash
curl -X POST http://localhost:3000/api/movimentacoes \
  -H "Content-Type: application/json" \
  -d '{
    "produto_id": "1",
    "tipo": "saida",
    "quantidade": 9999
  }'
```

**Response (400):**
```json
{
  "error": "Quantidade insuficiente em estoque"
}
```

**Efeito:** Nenhuma alteração no estoque. Movimentação bloqueada.

---

#### Exemplo 4: Produto Não Encontrado

Tentativa de criar movimentação para produto inexistente.

**Request:**
```bash
curl -X POST http://localhost:3000/api/movimentacoes \
  -H "Content-Type: application/json" \
  -d '{
    "produto_id": "999",
    "tipo": "entrada",
    "quantidade": 10
  }'
```

**Response (404):**
```json
{
  "error": "Produto não encontrado"
}
```

---

#### Exemplo 5: Validação de Quantidade Inválida

Tentativa de criar movimentação com quantidade zero ou negativa.

**Request:**
```bash
curl -X POST http://localhost:3000/api/movimentacoes \
  -H "Content-Type: application/json" \
  -d '{
    "produto_id": "1",
    "tipo": "entrada",
    "quantidade": 0
  }'
```

**Response (400):**
```json
{
  "error": "Quantidade deve ser maior que zero"
}
```

---

## Comportamento Importante: Atualização Automática do Estoque

Ao criar uma movimentação via `POST /api/movimentacoes`, o sistema executa **automaticamente** as seguintes ações:

1. **Valida** se o produto existe
2. **Busca** o registro de estoque do produto (ou cria um novo se não existir)
3. **Valida** se há quantidade suficiente (apenas para saídas)
4. **Calcula** a nova quantidade:
   - **Entrada:** `quantidade_atual + quantidade_movimentada`
   - **Saída:** `quantidade_atual - quantidade_movimentada`
5. **Cria** o registro na tabela `estoque_movimentacoes`
6. **Atualiza** a quantidade na tabela `estoque`

**Não existe endpoint para editar estoque diretamente.** Toda alteração de quantidade deve ser feita através de movimentações, garantindo rastreabilidade completa.

---

## Notas Finais

- Todos os IDs retornados são strings (conversão de BigInt do PostgreSQL)
- Datas seguem formato ISO 8601 (UTC)
- BigInts são automaticamente serializados para strings no JSON
- Erros de validação Zod retornam status 400 com mensagem descritiva
- Deletar um produto remove automaticamente seus registros de estoque e movimentações
- Deletar uma categoria com produtos associados retorna erro (é necessário remover os produtos primeiro)
