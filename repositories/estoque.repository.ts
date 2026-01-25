import prisma from '@/lib/db';
import { estoque, estoque_movimentacoes, tipo_movimentacao } from '@/generated/prisma/client';

export const findAllEstoque = async (): Promise<estoque[]> => {
  return prisma.estoque.findMany({
    include: {
      produtos: {
        include: {
          categorias: true,
        },
      },
    },
  });
};

export const findEstoqueByProdutoId = async (produto_id: bigint): Promise<estoque | null> => {
  return prisma.estoque.findUnique({
    where: { produto_id },
    include: {
      produtos: true,
    },
  });
};

export const createEstoque = async (produto_id: bigint, quantidade: number): Promise<estoque> => {
  return prisma.estoque.create({
    data: {
      produto_id,
      quantidade,
    },
  });
};

export const updateEstoqueQuantidade = async (produto_id: bigint, novaQuantidade: number): Promise<estoque> => {
  return prisma.estoque.update({
    where: { produto_id },
    data: {
      quantidade: novaQuantidade,
      atualizado_em: new Date(),
    },
  });
};

export const findAllMovimentacoes = async (filtros?: {
  tipo?: 'entrada' | 'saida';
  produto_id?: bigint;
  data_inicio?: Date;
  data_fim?: Date;
}): Promise<estoque_movimentacoes[]> => {
  const where: any = {};

  if (filtros?.tipo) {
    where.tipo = filtros.tipo;
  }

  if (filtros?.produto_id) {
    where.produto_id = filtros.produto_id;
  }

  if (filtros?.data_inicio || filtros?.data_fim) {
    where.criado_em = {};
    if (filtros.data_inicio) {
      where.criado_em.gte = filtros.data_inicio;
    }
    if (filtros.data_fim) {
      where.criado_em.lte = filtros.data_fim;
    }
  }

  return prisma.estoque_movimentacoes.findMany({
    where,
    include: {
      produtos: {
        include: {
          categorias: true,
        },
      },
    },
    orderBy: {
      criado_em: 'desc',
    },
  });
};

export const createMovimentacao = async (data: {
  produto_id: bigint;
  quantidade: number;
  tipo: tipo_movimentacao;
}): Promise<estoque_movimentacoes> => {
  return prisma.estoque_movimentacoes.create({
    data,
  });
};
