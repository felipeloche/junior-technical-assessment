# Respostas - Teste Técnico FullStack Júnior

## 1. O que você fez?

### 1.1 Correções Realizadas

#### Bug na Listagem de Produtos
**Arquivo:** `app/api/produtos/route.ts`

**Problema identificado:**
O endpoint GET de produtos retornava um erro hardcoded ao invés de buscar os dados do banco:
```typescript
return NextResponse.json({ error: "Not implemented" }, { status: 501 });
```

**Solução implementada:**
- Removido o return de erro fixo
- Implementada chamada ao service `produtosService.getAllProdutos()`
- Adicionada serialização de BigInt para JSON (compatibilidade com IDs do PostgreSQL)
- Tratamento de erros adequado com try-catch

**Resultado:**
Endpoint funcional retornando lista completa de produtos com suas categorias e informações de estoque.

---

### 1.2 Implementações Realizadas

#### Parte 2: Módulo de Estoque (Backend)

**Schema do Banco de Dados**
- **Arquivo:** `prisma/schema.prisma`
- Criados models `estoque` e `estoque_movimentacoes`
- Adicionado enum `tipo_movimentacao` (entrada/saída)
- Estabelecidas relações com tabela `produtos` usando cascade delete
- Gerado cliente Prisma com `npx prisma generate`

**Repository Layer**
- **Arquivo:** `repositories/estoque.repository.ts`
- Métodos implementados:
  - `findAllEstoque()` - Lista estoque completo com produtos e categorias
  - `findAllMovimentacoes()` - Lista histórico de movimentações com filtros opcionais
  - `findEstoqueByProdutoId()` - Busca estoque de produto específico
  - `createEstoque()` - Cria registro inicial de estoque
  - `updateEstoqueQuantidade()` - Atualiza quantidade em estoque
  - `createMovimentacao()` - Registra nova movimentação

**Service Layer**
- **Arquivo:** `services/estoque.service.ts`
- Lógica de negócio implementada:
  - `getAllEstoque()` - Retorna lista de estoque
  - `getMovimentacoes()` - Retorna movimentações com filtros
  - `registrarMovimentacao()` - 
    1. Valida existência do produto
    2. Busca ou cria registro de estoque
    3. Verifica quantidade suficiente para saídas
    4. Calcula nova quantidade (entrada soma, saída subtrai)
    5. Cria registro de movimentação
    6. Atualiza quantidade no estoque
    7. Retorna sucesso ou erro apropriado

**API Routes**
- **Arquivo:** `app/api/estoque/route.ts`
  - GET: Lista estado atual do estoque com todos os produtos

- **Arquivo:** `app/api/movimentacoes/route.ts`
  - GET: Lista histórico de movimentações com suporte a filtros (tipo, produto_id, período)
  - POST: Cria nova movimentação com validações de estoque

**Validações implementadas:**
- Produto deve existir antes de criar movimentação
- Saída bloqueada se quantidade insuficiente em estoque
- Quantidade deve ser maior que zero
- Tipo de movimentação deve ser 'entrada' ou 'saida'

---

#### Parte 2: Módulo de Estoque (Frontend)

**React Query Hooks**
- **Arquivo:** `hooks/use-estoque.ts`
- Types TypeScript criados: `Estoque`, `Movimentacao`, `CreateMovimentacaoPayload`
- Schemas Zod para validação: `estoqueSchema`, `movimentacaoSchema`, `createMovimentacaoSchema`
- Hooks implementados:
  - `useEstoque()` - Busca lista de estoque
  - `useMovimentacoes()` - Busca histórico de movimentações
  - `useCreateMovimentacao()` - Mutation para criar movimentação com invalidação automática de cache

**Definição de Colunas**
- **Arquivo:** `components/estoque/estoque-columns.ts`
  - Colunas: Produto, SKU, Categoria, Quantidade, Estoque Mínimo, Última Atualização
  - Formatação de datas com `date-fns` (dd/MM/yyyy HH:mm)

- **Arquivo:** `components/estoque/movimentacao-columns.tsx`
  - Colunas: Data, Produto, Tipo, Quantidade
  - Badges coloridos: verde para entrada, vermelho para saída
  - Formatação consistente de datas

**Views**
- **Arquivo:** `components/views/estoque-view.tsx`
  - Tabela de estado atual do estoque
  - Botão para nova movimentação
  - Tratamento de loading e erros

- **Arquivo:** `components/views/movimentacoes-view.tsx`
  - Tabela de histórico de movimentações
  - Badges visuais para diferenciar entradas e saídas
  - Botão para nova movimentação

**Modal de Criação**
- **Arquivo:** `components/estoque/movimentacao-add-modal.tsx`
- Form com validação Zod:
  - Select de produto (busca de `/api/produtos`)
  - Select de tipo (entrada/saída)
  - Input de quantidade (mínimo 1)
- Toast de feedback (sucesso/erro)
- Atualização automática das tabelas após criação

**Atualização da Página Principal**
- **Arquivo:** `app/page.tsx`
- Expandido de 2 para 4 abas:
  1. Categorias
  2. Produtos
  3. Estado do Estoque
  4. Histórico de Movimentações

---

#### Parte 3: Filtros, Ordenação e Buscas

**Filtros Implementados**

*Produtos (`components/views/produtos-view.tsx`):*
- Filtro por categoria (select com lista de categorias)
- Filtro por marca (select com marcas únicas extraídas dos produtos)
- Implementação com `useMemo` para performance
- Filtros combinados funcionam simultaneamente

*Estoque (`components/views/estoque-view.tsx`):*
- Filtro por categoria
- Filtro por status de estoque:
  - **Zerado**: quantidade = 0
  - **Baixo**: quantidade > 0 e quantidade < estoque_minimo
  - **Normal**: quantidade >= estoque_minimo
- Lógica de comparação com estoque mínimo

*Movimentações (`components/views/movimentacoes-view.tsx`):*
- Filtro por tipo (entrada/saída)
- Filtro por produto
- Filtro por período com date picker customizado:
  - Data início e data fim
  - Calendário visual em português
  - Formatação dd/MM/yyyy

**Ordenação Implementada**

*DataTable (`components/custom/data-table.tsx`):*
- Adicionado `getSortedRowModel` do TanStack Table
- Estado de sorting com `SortingState`
- Headers clicáveis em todas as colunas
- Ícones visuais dinâmicos:
  - `ArrowUpDown` (↕) - coluna sem ordenação
  - `ArrowUp` (↑) - ordenação ascendente
  - `ArrowDown` (↓) - ordenação descendente
- Feedback visual com cursor pointer e hover

**Resultado:** Ordenação automática em todas as 4 tabelas sem necessidade de configuração individual por coluna.

**Busca Implementada**

*DataTable (`components/custom/data-table.tsx`):*
- Adicionado `getFilteredRowModel` do TanStack Table
- Estado de filtro global (`globalFilter`)
- Sincronização entre DataTable e views
- Busca em tempo real

*Implementação por tabela:*
- **Categorias:** ID, nome, descrição, data de criação
- **Produtos:** ID, SKU, nome, categoria, marca, estoque mínimo, data de criação
- **Estoque:** produto, SKU, categoria, quantidade, estoque mínimo, última atualização
- **Movimentações:** data, produto, tipo, quantidade

**Busca funciona simultaneamente com filtros** - usuário pode combinar busca textual com filtros específicos.

**Componentes UI Adicionados**

- Instalados via shadcn/ui:
  - `components/ui/calendar.tsx` - Calendário visual com react-day-picker
  - `components/ui/popover.tsx` - Popover para dropdown do calendário

- Criado componente customizado:
  - `components/ui/date-picker.tsx` - DatePicker reutilizável
    - Localização em português (pt-BR)
    - Formatação dd/MM/yyyy
    - Ícone de calendário
    - Integração com react-day-picker 9.13.0

---

### 1.3 Processo de Análise e Desenvolvimento

#### Análise Inicial

1. **Estudo da Estrutura Existente**
   - Identificação do padrão arquitetural: Repository → Service → API Route → React Query Hook → Component
   - Análise de tecnologias: Next.js 16, React 19, Prisma ORM, TanStack Query, shadcn/ui
   - Compreensão do esquema do banco de dados PostgreSQL
   - Estudo dos componentes UI existentes e padrões de estilo

2. **Identificação do Bug**
   - Debug do endpoint de produtos através dos logs de erro
   - Análise do código em `app/api/produtos/route.ts`
   - Identificação do return hardcoded impedindo a listagem

3. **Planejamento da Implementação**
   - Criação de plano detalhado por etapas conforme estipulado no README (backend → frontend → melhorias)
   - Definição de testes manuais para cada fase (desde testes de requisição pelo console do devtools até modais que funcionam ou não)
   - Priorização: funcionalidade primeiro, melhorias depois

#### Abordagem de Desenvolvimento

**Backend-First:**
- Implementação completa do backend antes do frontend
- Testes de cada endpoint antes de prosseguir
- Validação de regras de negócio (estoque suficiente, produto existe)

**Manutenção de Padrões:**
- Seguimento rigoroso dos padrões existentes no projeto
- Uso consistente de Prisma para queries
- Implementação de validação com Zod
- Serialização de BigInt para compatibilidade JSON
- Estrutura de pastas mantida (repositories, services, components/views)

**Decisões Técnicas:**
- Uso de `useMemo` para filtros (otimização de performance)
- Date picker customizado para melhor UX (vs input nativo)
- Implementação de busca global, usando todas as colunas como parâmetros
- Badges coloridos para status visuais (entrada/saída)

**Controle de Versão:**
- Branches organizadas por tipo: `fix/`, `feat/`, `docs/`
- Commits descritivos seguindo padrão conventional commits
- Pull Requests com descrições detalhadas
- Merges incrementais: feature branches → develop → master

---

## 2. O que poderia ser diferente?

### 2.1 Testes

**Situação atual:**
- Nenhum teste automatizado implementado (unitário, integração ou E2E)
- Testes foram todos manuais durante o desenvolvimento

**Abordagem alternativa:**
- Implementar testes unitários para repositories e services (Jest)
- Testes de integração para API routes (Supertest)
- Testes E2E para fluxos críticos (Playwright ou Cypress)

**Possíveis ganhos:** Confiabilidade, facilidade de refatoração, documentação viva do código.

### 2.2 Otimizações de Performance

**Frontend:**
- Filtros implementados no frontend processam todos os dados
- Sem paginação nas tabelas (se torna um problema com grandes volumes)
- Falta debounce no input de busca

**Abordagem alternativa:**
- Filtros e busca processados no backend (query params na API)
- Implementar paginação
- Adicionar debounce (300ms) no campo de busca

**Possíveis ganhos:** Melhor performance com grandes datasets, menor consumo de memória no cliente.

### 2.3 Gestão de Dados Históricos e Auditoria

**Situação atual:**
- Tabelas possuem apenas campo `criado_em` (timestamp de criação)
- Deletar produto remove permanentemente do banco de dados
- Cascade delete apaga todo o histórico de movimentações e estoque
- Sem rastreamento de quando registros foram modificados
- Perda de rastreabilidade e auditoria

**Problemas identificados:**

1. **Ausência de timestamp de atualização:**
   - Categorias e produtos não possuem campo `atualizado_em`
   - Dificulta identificar quando um registro foi modificado pela última vez
   - Impossibilita ordenação por "últimas alterações"
   - Complica debugging ("quando esse produto foi alterado?")

2. **Hard delete sem preservação de histórico:**
   - Deletar produto remove permanentemente do banco
   - Cascade delete apaga todo histórico de movimentações e estoque
   - Perda de dados importantes para análises futuras
   - Impossibilidade de rastrear "o que aconteceu com aquele estoque?"
   - Violação de requisitos de auditoria em alguns setores

**Abordagens alternativas:**

**1. Implementar coluna `atualizado_em`:**
- Adicionar campo `atualizado_em DateTime? @updatedAt` em `categorias` e `produtos`
- Prisma atualiza automaticamente o timestamp a cada modificação
- Permite ordenar registros por "recém atualizados"
- Facilita auditoria e rastreamento de alterações
- **Observação:** Tabela `estoque` já possui esse campo

**2. Implementar soft delete:**
- Adicionar campos `ativo Boolean @default(true)` e `deletado_em DateTime?`
- Ao deletar, marcar `ativo = false` ao invés de remover do banco
- Filtrar produtos ativos nas queries principais (listagens, selects)
- Manter produtos inativos acessíveis no histórico de movimentações
- Exibir indicação visual para produtos removidos ("Produto Removido")
- Adicionar filtro opcional "Mostrar produtos inativos" para administradores

**Possíveis ganhos:**
- Rastreabilidade completa de alterações e exclusões
- Preservação de histórico de movimentações
- Facilita auditoria e debugging
- Possibilidade de restaurar registros deletados
- Compliance com regulamentações de auditoria
- Padrão da indústria (`created_at` + `updated_at`)

### 2.4 Tratamento de Erros

**Situação atual:**
- Erros genéricos retornados ao frontend
- Console.error usado para debug

**Abordagem alternativa:**
- Sistema de logs estruturado
- Códigos de erro padronizados
- Mensagens de erro mais específicas para o usuário
- Mnitoramento de erros em produção

**Possíveis ganhos:** Debugging mais fácil, melhor experiência do usuário, monitoramento proativo.

---

## 3. Sugestões de próximos passos

### 3.1 Funcionalidades de Negócio

**Autenticação e Autorização:**
- Sistema de login (NextAuth.js)
- Controle de permissões por usuário (admin, operador, visualizador)
- Audit log (quem fez qual movimentação e quando)

**Relatórios e Analytics:**
- Dashboards (produtos com estoque baixo, movimentações do mês)
- Gráficos de entrada/saída ao longo do tempo
- Exportação de dados (CSV, Excel, PDF)
- Relatório de produtos mais movimentados

**Alertas e Notificações:**
- Notificação quando estoque atinge nível mínimo
- Email/webhook quando produto zerado
- Histórico de alertas enviados

**Gestão Avançada:**
- Lotes e validades (rastreabilidade)
- Múltiplos depósitos/localizações
- Transferência entre depósitos
- Inventário (contagem física vs sistema)
- **Soft delete de produtos** (preservar histórico de movimentações)

### 3.2 Melhorias Técnicas

**Validação e Qualidade:**
- Implementar testes automatizados (unitários, integração, E2E)
- Adicionar validações Zod nos endpoints da API
- Configurar CI/CD com linting e testes
- Pre-commit hooks com Husky (lint, format, tests)

**Performance:**
- Implementar paginação nas tabelas (cursor-based)
- Adicionar debounce na busca (lodash.debounce ou custom)
- Otimizar queries com índices no banco (produto_id, criado_em)
- Implementar cache (Frontend já tem com Tanstack Query, mas backend poderia usar Redis)

**DevOps e Infraestrutura:**
- Migrations automáticas do Prisma (versionamento de schema)
- Seed scripts para popular banco de desenvolvimento
- Docker Compose com volumes persistentes
- Ambiente de staging
- Monitoramento (logs, métricas, APM)

**UX/UI:**
- Confirmação antes de operações destrutivas
- Undo de movimentações (soft delete)
- Modo escuro (dark mode)
- Responsividade mobile (tabelas adaptativas)
- Atalhos de teclado (ex: Ctrl+K para busca rápida)

### 3.3 Refatorações

**Código:**
- Extrair lógica de filtros para custom hooks reutilizáveis
- Criar componentes genéricos para filtros (FilterSelect, FilterDateRange)
- Centralizar formatação de datas (helper function)
- Tipagem mais estrita (evitar `any`, usar types/interfaces bem definidos)

**Arquitetura:**
- Separar lógica de transformação de dados (DTOs)
- Documentação técnica (ADRs - Architecture Decision Records)
