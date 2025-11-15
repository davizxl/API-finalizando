import { Injectable, NotFoundException } from '@nestjs/common';
import { Employee } from './employee.entity';

@Injectable()
export class EmployeeService {
  private employees: Employee[] = [];
  private idCounter = 1;

  create(data: { name: string; role: string }) {
    const newEmployee = {
      id: this.idCounter++,
      ...data,
    };

    this.employees.push(newEmployee);
    return newEmployee;
  }

  findAll() {
    return this.employees;
  }

  findOne(id: number) {
    const emp = this.employees.find(e => e.id === id);
    if (!emp) throw new NotFoundException('Colaborador não encontrado');
    return emp;
  }

  update(id: number, data: Partial<Employee>) {
    const emp = this.findOne(id);
    Object.assign(emp, data);
    return emp;
  }

  remove(id: number) {
    const index = this.employees.findIndex(e => e.id === id);
    if (index === -1) throw new NotFoundException('Colaborador não encontrado');
    this.employees.splice(index, 1);
    return { message: 'Colaborador removido' };
  }
}