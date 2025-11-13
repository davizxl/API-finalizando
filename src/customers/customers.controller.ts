import { Body, Controller, Get, Post, Put, Delete, Param } from '@nestjs/common';
import { CustomersService } from './customers.service';

@Controller('customers')
export class CustomersController {

  constructor(private readonly customersService: CustomersService) {}

  
  @Get()
  findAll() {
    return this.customersService.findAll();
  }


  @Post()
  create(@Body() body) {
    return this.customersService.create(body);
  }


  @Put(':id')
  update(@Param('id') id: number, @Body() body) {
    return this.customersService.update(id, body);
  }


  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.customersService.remove(id);
  }
}
