import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { OrderService } from './providers/order.service.js';
import { CreateOrderDto } from './dtos/create-order.dto.js';
import { dateRangeQuery } from '../dashboard/dtos/order-summary-query.dto.js';
import { GetOrderSummaryProvider } from './providers/get-order-summary.provider.js';

@Controller('api/order')
export class OrderController {
  constructor(private readonly orderService: OrderService) {}

  @Post()
  public createOrder(@Body() createOrderDto: CreateOrderDto) {
    return this.orderService.createOrder(createOrderDto);
  }
}
