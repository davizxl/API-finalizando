import { DataSource } from 'typeorm';
import { Customer } from './src/customers/customer.entity';

export const AppDataSource = new DataSource({
  type: 'mysql',
  host: 'localhost',
  port: 3306,
  username: 'root',
  password: '',
  database: 'loja-senai',
  entities: [Customer],
  migrations: ['src/migrations/*.ts'],
  synchronize: false,
});
