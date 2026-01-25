import { NextResponse } from 'next/server';
import * as service from '@/services/estoque.service';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    const filtros: any = {};

    const tipo = searchParams.get('tipo');
    if (tipo === 'entrada' || tipo === 'saida') {
      filtros.tipo = tipo;
    }

    const produto_id = searchParams.get('produto_id');
    if (produto_id) {
      filtros.produto_id = BigInt(produto_id);
    }

    const data_inicio = searchParams.get('data_inicio');
    if (data_inicio) {
      filtros.data_inicio = new Date(data_inicio);
    }

    const data_fim = searchParams.get('data_fim');
    if (data_fim) {
      filtros.data_fim = new Date(data_fim);
    }

    const movimentacoes = await service.getMovimentacoes(filtros);
    const movimentacoesSerialized = JSON.parse(
      JSON.stringify(movimentacoes, (key, value) =>
        typeof value === 'bigint' ? value.toString() : value
      )
    );
    return NextResponse.json(movimentacoesSerialized);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Falha ao buscar movimentações' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { produto_id, quantidade, tipo } = body;

    // Validação de campos obrigatórios
    if (!produto_id || !quantidade || !tipo) {
      return NextResponse.json(
        { error: 'produto_id, quantidade e tipo são obrigatórios' },
        { status: 400 }
      );
    }

    // Validação de tipo
    if (tipo !== 'entrada' && tipo !== 'saida') {
      return NextResponse.json(
        { error: 'tipo deve ser "entrada" ou "saida"' },
        { status: 400 }
      );
    }

    // Validação de quantidade
    if (quantidade <= 0) {
      return NextResponse.json(
        { error: 'quantidade deve ser maior que zero' },
        { status: 400 }
      );
    }

    const movimentacao = await service.registrarMovimentacao({
      produto_id: BigInt(produto_id),
      quantidade,
      tipo,
    });

    const movimentacaoSerialized = JSON.parse(
      JSON.stringify(movimentacao, (key, value) =>
        typeof value === 'bigint' ? value.toString() : value
      )
    );

    return NextResponse.json(movimentacaoSerialized, { status: 201 });
  } catch (error: any) {
    console.error(error);

    // Tratamento de erros específicos
    if (error.message === 'Produto não encontrado') {
      return NextResponse.json({ error: error.message }, { status: 404 });
    }

    if (error.message.includes('Quantidade insuficiente')) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ error: 'Falha ao criar movimentação' }, { status: 500 });
  }
}
