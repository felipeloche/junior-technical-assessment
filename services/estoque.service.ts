import * as repository from '@/repositories/estoque.repository';
import * as produtosRepository from '@/repositories/produtos.repository';
import { estoque, estoque_movimentacoes, tipo_movimentacao } from '@/generated/prisma/client';

export const getAllEstoque = async (): Promise<estoque[]> => {
  return repository.findAllEstoque();
};

export const getMovimentacoes = async (filtros?: {
  tipo?: 'entrada' | 'saida';
  produto_id?: bigint;
  data_inicio?: Date;
  data_fim?: Date;
}): Promise<estoque_movimentacoes[]> => {
  return repository.findAllMovimentacoes(filtros);
};

export const registrarMovimentacao = async (data: {
  produto_id: bigint;
  quantidade: number;
  tipo: tipo_movimentacao;
}): Promise<estoque_movimentacoes> => {
  const { produto_id, quantidade, tipo } = data;

  // 1. Validar se produto existe
  const produto = await produtosRepository.findById(produto_id);
  if (!produto) {
    throw new Error('Produto não encontrado');
  }

  // 2. Buscar estoque atual do produto
  let estoqueAtual = await repository.findEstoqueByProdutoId(produto_id);

  // Se não existe estoque, criar com quantidade 0
  if (!estoqueAtual) {
    estoqueAtual = await repository.createEstoque(produto_id, 0);
  }

  // 3. Se tipo = 'saida': verificar se há quantidade suficiente
  if (tipo === 'saida' && estoqueAtual.quantidade < quantidade) {
    throw new Error(`Quantidade insuficiente em estoque. Disponível: ${estoqueAtual.quantidade}, Solicitado: ${quantidade}`);
  }

  // 4. Calcular nova quantidade
  const novaQuantidade = tipo === 'entrada'
    ? estoqueAtual.quantidade + quantidade
    : estoqueAtual.quantidade - quantidade;

  // 5. Criar registro em estoque_movimentacoes
  const movimentacao = await repository.createMovimentacao({
    produto_id,
    quantidade,
    tipo,
  });

  // 6. Atualizar quantidade em estoque
  await repository.updateEstoqueQuantidade(produto_id, novaQuantidade);

  // 7. Retornar a movimentação criada
  return movimentacao;
};
