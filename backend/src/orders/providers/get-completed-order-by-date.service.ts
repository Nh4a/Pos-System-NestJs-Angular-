import { Injectable } from '@nestjs/common';
import { OrderService } from './order.service.js';
import { OrderSummaryQueryDto } from '../dtos/order-summary-query.dto.js';

@Injectable()
export class GetCompletedOrderByDateService {
  constructor(private readonly orderService: OrderService) {}

  public getCompletedOrder(query: OrderSummaryQueryDto) {
  }
}
