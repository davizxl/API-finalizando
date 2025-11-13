import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Customer } from './customer.entity';

@Injectable()
export class CustomersService {

  constructor(
    @InjectRepository(Customer)
    private readonly customerRepo: Repository<Customer>,
  ) {}


  findAll() {
    return this.customerRepo.find();
  }


  create(data: Partial<Customer>) {
    const customer = this.customerRepo.create(data);
    return this.customerRepo.save(customer);
  }


  update(id: number, data: Partial<Customer>) {
    return this.customerRepo.update(id, data);
  }


  remove(id: number) {
    return this.customerRepo.delete(id);
  }
}
