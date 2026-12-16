import { Injectable } from '@nestjs/common';
import { OrderService } from '../../orders/providers/order.service.js';
import { OrderSummaryQueryDto } from '../../orders/dtos/order-summary-query.dto.js';

@Injectable()
export class DashboardService {
  constructor(
    private readonly orderService: OrderService
  ) {}

  public getOrderSummary(query: OrderSummaryQueryDto) {
    return this.orderService.getOrderSummary(query);
  }

  public getRevenueChart(query: OrderSummaryQueryDto){
    return this.orderService.getOrderStatsByPeriod(query)
  }

  public getPaymentMethodsTotal(query: OrderSummaryQueryDto){
    return this.orderService.getOrderPaymentMethodTotal(query)
  }
}
// getOrderSummary
