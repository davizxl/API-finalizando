import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Employee {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string; // nome do colaborador

  @Column()
  role: string; // cargo (ex: vendedor, gerente)
}
