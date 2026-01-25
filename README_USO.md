# Guia de Uso do Sistema

Este documento fornece instruções detalhadas sobre como configurar, executar e utilizar o sistema de gerenciamento de estoque.

## 1. Pré-requisitos

Antes de começar, certifique-se de que você tem os seguintes softwares instalados em sua máquina:

- [Node.js](https://nodejs.org/) (versão 18 ou superior)
- [npm](https://www.npmjs.com/) (incluído com Node.js)
- [Docker](https://www.docker.com/get-started)
- [Docker Compose](https://docs.docker.com/compose/install/)
- [Git](https://git-scm.com/)

---

## 2. Instalação e Configuração

### 2.1. Clone o Repositório

```bash
git clone https://github.com/felipeloche/junior-technical-assessment
cd junior-technical-assessment
```

### 2.2. Instale as Dependências

Execute o seguinte comando para instalar todas as dependências do projeto listadas no `package.json`:

```bash
npm install
```

### 2.3. Configure o Banco de Dados

#### Inicie o Container Docker

Este comando irá iniciar um container Docker com o banco de dados PostgreSQL:

```bash
docker-compose up -d
```

#### Restaure o Banco de Dados

Para garantir que seu banco de dados esteja no estado inicial esperado (com todas as tabelas criadas e dados de exemplo), execute:

```bash
docker exec -i junior-technical-assessment-db-1 psql -U postgres -d postgres < sql/init.sql
```

_Nota: O nome do container `junior-technical-assessment-db-1` pode variar dependendo do seu ambiente Docker. Verifique com `docker ps` se necessário._

### 2.4. Configure as Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto com o seguinte conteúdo:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5433/postgres"
```

Este arquivo é necessário para que o Prisma consiga se conectar ao banco de dados.

### 2.5. Gere o Cliente Prisma

O projeto usa o Prisma para interagir com o banco de dados. Após o banco estar configurado, gere o cliente Prisma:

```bash
npx prisma generate
```

---

## 3. Execução da Aplicação

### 3.1. Inicie o Servidor de Desenvolvimento

Execute o seguinte comando para iniciar o servidor de desenvolvimento do Next.js:

```bash
npm run dev
```

O servidor será iniciado na porta **3000**. Abra [http://localhost:3000](http://localhost:3000) em seu navegador para acessar a aplicação.

---

## 4. Utilizando o Sistema

O sistema é dividido em **4 módulos principais**, acessíveis através de abas na interface:

### 4.1. Gerenciamento de Categorias

**Localização:** Primeira aba "Categorias"

**Funcionalidades:**
- **Visualizar categorias**: Tabela com lista de todas as categorias cadastradas
- **Criar categoria**: Clique no botão "Nova Categoria" para abrir o modal de criação
  - **Nome** (obrigatório): Nome da categoria
  - **Descrição** (opcional): Descrição detalhada da categoria
- **Editar categoria**: Clique no texto 'Edit' no final da linha da categoria
- **Deletar categoria**: Clique no texto 'Delete' no final da linha da categoria

**Exemplo de uso:**
1. Clique em "Nova Categoria"
2. Preencha o nome (ex: "Limpeza e Higienização")
3. Adicione uma descrição (ex: "Produtos para limpeza e higienização de ambientes")
4. Clique em "Criar Categoria"
5. Uma notificação de sucesso será exibida e a tabela será atualizada automaticamente

---

### 4.2. Gerenciamento de Produtos

**Localização:** Segunda aba "Produtos"

**Funcionalidades:**
- **Visualizar produtos**: Tabela com lista de todos os produtos cadastrados, incluindo:
  - SKU (código único do produto)
  - Nome
  - Categoria
  - Marca
  - Estoque mínimo
  - Data de criação (Criado Em)
- **Criar produto**: Clique no botão "Novo Produto" para abrir o modal de criação
  - **SKU** (obrigatório): Código único de identificação
  - **Nome** (obrigatório): Nome do produto
  - **Categoria** (obrigatório): Selecione de uma lista de categorias existentes
  - **Marca** (opcional): Marca do produto (padrão: "Generico")
  - **Estoque mínimo** (opcional): Quantidade mínima recomendada em estoque
- **Editar produto**: Clique no texto 'Edit' no final da linha da categoria
- **Deletar produto**: Clique no texto 'Delete' no final da linha da categoria

**Validações:**
- SKU deve ser único (não pode haver produtos com SKUs duplicados)
- Todos os campos obrigatórios devem ser preenchidos
- Estoque mínimo deve ser um número não negativo

**Exemplo de uso:**
1. Clique em "Novo Produto"
2. Preencha o SKU (ex: "LIM-001")
3. Preencha o nome (ex: "Detergente Líquido 500ml")
4. Selecione a categoria (ex: "Limpeza e Higienização")
5. Preencha a marca (ex: "Ypê")
6. Defina o estoque mínimo (ex: 10)
7. Clique em "Criar Produto"

---

### 4.3. Controle de Estoque

**Localização:** Terceira aba "Estado do Estoque"

**Funcionalidades:**
- **Visualizar estado atual do estoque**: Tabela com informações de todos os produtos:
  - Nome do produto
  - SKU
  - Categoria
  - Quantidade atual em estoque
  - Estoque mínimo
  - Última atualização
- **Registrar movimentação**: Clique no botão "Nova Movimentação"

**Indicadores visuais:**
- Produtos com quantidade abaixo do estoque mínimo podem ser identificados através dos filtros

---

### 4.4. Histórico de Movimentações

**Localização:** Quarta aba "Histórico de Movimentações"

**Funcionalidades:**
- **Visualizar histórico completo**: Tabela com todas as movimentações realizadas:
  - Data e hora da movimentação
  - Produto movimentado
  - Tipo (Entrada ou Saída)
  - Quantidade movimentada
- **Registrar nova movimentação**: Clique no botão "Nova Movimentação"

**Registrando uma movimentação:**
1. Clique em "Nova Movimentação" (disponível tanto na aba de Estoque quanto de Movimentações)
2. No modal, preencha:
   - **Produto** (obrigatório): Selecione o produto da lista
   - **Tipo** (obrigatório): Escolha "Entrada" ou "Saída"
   - **Quantidade** (obrigatório): Quantidade a ser movimentada (deve ser maior que 0)
3. Clique em "Criar Movimentação"

**Validações:**
- Quantidade deve ser maior que zero
- Para movimentações de **saída**, o sistema verifica se há quantidade suficiente em estoque
- Se não houver estoque suficiente, uma mensagem de erro será exibida

**Exemplo de uso - Entrada:**
1. Clique em "Nova Movimentação"
2. Selecione o produto "Detergente Líquido 500ml"
3. Selecione tipo "Entrada"
4. Digite quantidade: 50
5. Clique em "Criar Movimentação"
6. O estoque do produto será aumentado em 50 unidades

**Exemplo de uso - Saída:**
1. Clique em "Nova Movimentação"
2. Selecione o produto "Detergente Líquido 500ml"
3. Selecione tipo "Saída"
4. Digite quantidade: 5
5. Clique em "Criar Movimentação"
6. O estoque do produto será reduzido em 5 unidades

**Badges visuais:**
- **Verde**: Movimentação de entrada
- **Vermelho**: Movimentação de saída

---

## 5. Filtros, Ordenação e Busca

O sistema oferece recursos avançados de filtragem, ordenação e busca para facilitar a consulta de informações.

### 5.1. Filtros por Tabela

#### Produtos
- **Categoria**: Filtra produtos por categoria específica
- **Marca**: Filtra produtos por marca

#### Estoque
- **Categoria**: Filtra itens por categoria
- **Status**: Filtra por nível de estoque:
  - **Todos**: Filtro padrão
  - **Zerado**: Quantidade = 0
  - **Baixo**: Quantidade > 0 e menor que estoque mínimo
  - **Normal**: Quantidade maior ou igual ao estoque mínimo

#### Histórico de Movimentações
- **Tipo**: Filtra por tipo de movimentação (Todos/Entrada/Saída)
- **Produto**: Filtra movimentações de um produto específico
- **Período**: Filtra por intervalo de datas (data início e data fim)
  - Use o calendário visual para selecionar as datas
  - Formato: dd/MM/yyyy

**Como usar filtros:**
1. Localize a área de filtros acima da tabela
2. Selecione os filtros desejados nos dropdowns
3. Para filtro de período, clique no campo de data para abrir o calendário
4. Os filtros podem ser combinados (aplicados simultaneamente)
5. A tabela será atualizada automaticamente conforme você aplica os filtros

---

### 5.2. Ordenação

Todas as tabelas possuem **ordenação por coluna**.

**Como usar:**
1. Clique no **cabeçalho da coluna** que deseja ordenar
2. Ícones visuais indicam o estado da ordenação:
   - **↑↓** (setas duplas): Coluna sem ordenação
   - **↑** (seta para cima): Ordenação ascendente (A-Z, 0-9)
   - **↓** (seta para baixo): Ordenação descendente (Z-A, 9-0)
3. Clique novamente no mesmo cabeçalho para inverter a ordenação
4. Clique em outro cabeçalho para ordenar por uma coluna diferente

---

### 5.3. Busca

Cada tabela possui um **campo de busca global** que pesquisa em múltiplas colunas simultaneamente.

**Como usar:**
1. Localize o campo "Buscar..." acima da tabela
2. Digite o termo de pesquisa
3. A busca é realizada **em tempo real** (conforme você digita)
4. A busca pode ser combinada com filtros e ordenação

**Exemplos:**
- Digite "detergente" para encontrar todos os produtos com essa palavra
- Digite "LIM-001" para encontrar o produto com esse SKU
- Digite "entrada" para filtrar movimentações de entrada

---

## 6. Informações Técnicas

### 6.1. Banco de Dados

O banco de dados PostgreSQL é executado dentro de um container Docker com as seguintes configurações:

| Propriedade | Valor |
|-------------|-------|
| **Host** | `localhost` |
| **Porta** | `5433` |
| **Usuário** | `postgres` |
| **Senha** | `postgres` |
| **Nome do Banco** | `postgres` |

### 6.2. Estrutura de Tabelas

O sistema utiliza as seguintes tabelas principais:

- **categorias**: Armazena as categorias de produtos
- **produtos**: Armazena os produtos cadastrados
- **estoque**: Armazena a quantidade atual de cada produto
- **estoque_movimentacoes**: Registra todas as entradas e saídas de produtos

### 6.3. Tecnologias Utilizadas

- **Frontend**: Next.js 16, React 19, TypeScript
- **Backend**: Next.js API Routes
- **Banco de Dados**: PostgreSQL 17
- **ORM**: Prisma 7.2.0
- **State Management**: TanStack Query (React Query) 5.90.19
- **Validação**: Zod 4.3.5
- **UI Components**: shadcn/ui
- **Estilização**: Tailwind CSS 3.4.18

---

## 7. Solução de Problemas

### 7.1. Erro de conexão com o banco de dados

**Erro:** `Can't reach database server`

**Solução:**
1. Verifique se o Docker está rodando: `docker ps`
2. Verifique se o container do banco está ativo
3. Confirme que o arquivo `.env` está configurado corretamente
4. Reinicie o container: `docker-compose restart`

### 7.2. Produtos não aparecem na listagem

**Solução:**
1. Verifique se o banco foi restaurado corretamente
2. Execute novamente: `docker exec -i junior-technical-assessment-db-1 psql -U postgres -d postgres < sql/init.sql`
3. Gere o cliente Prisma novamente: `npx prisma generate`

### 7.3. Erro ao deletar categoria

**Erro:** A categoria não pode ser deletada

**Solução:** Essa categoria possui produtos associados. Você deve primeiro:
1. Deletar todos os produtos dessa categoria
2. Ou mover os produtos para outra categoria
3. Depois tentar deletar a categoria novamente

---

## 8. Suporte

Para dúvidas ou problemas técnicos, entre em contato através do e-mail felipe.loche@hotmail.com
