import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CustomersModule } from './customers/customers.module';
import { EmployeeModule, } from './employee/employee.module';
import { VendasModule } from './vendas/vendas.module';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '',
      database: 'loja-senai',
      autoLoadEntities: true,
      synchronize: false,
      logging: true,
    }),
    CustomersModule,
    VendasModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
