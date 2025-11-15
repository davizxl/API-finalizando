import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateVendaDto } from './dto/create-venda.dto';
import { UpdateVendaDto } from './dto/update-venda.dto';

@Injectable()
export class VendasService {

  private vendas: any[] = [];
  private id = 1;

  create(createVendaDto: CreateVendaDto) {
    const novaVenda = {
      id: this.id++,
      vendedor: createVendaDto.vendedor,
      cliente: createVendaDto.cliente,
      produto: createVendaDto.produto,
      quantidade: createVendaDto.quantidade,
      total: createVendaDto.total,
    };

    this.vendas.push(novaVenda);
    return novaVenda;
  }

  findAll() {
    return this.vendas;
  }

  findOne(id: number) {
    const venda = this.vendas.find(v => v.id === id);

    if (!venda) {
      throw new NotFoundException('Venda não encontrada');
    }

    return venda;
  }

  update(id: number, updateVendaDto: UpdateVendaDto) {
    const venda = this.findOne(id);

    venda.vendedor = updateVendaDto.vendedor ?? venda.vendedor;
    venda.cliente = updateVendaDto.cliente ?? venda.cliente;
    venda.produto = updateVendaDto.produto ?? venda.produto;
    venda.quantidade = updateVendaDto.quantidade ?? venda.quantidade;
    venda.total = updateVendaDto.total ?? venda.total;

    return venda;
  }

  remove(id: number) {
    const index = this.vendas.findIndex(v => v.id === id);

    if (index === -1) {
      throw new NotFoundException('Venda não encontrada');
    }

    this.vendas.splice(index, 1);

    return { message: 'Venda removida com sucesso!' };
  }
}

