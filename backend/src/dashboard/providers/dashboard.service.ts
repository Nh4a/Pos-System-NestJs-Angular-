import { Injectable } from '@nestjs/common';
import { OrderService } from '../../orders/providers/order.service.js';
import { dateRangeQuery } from '../dtos/order-summary-query.dto.js';
import { ProductService } from '../../product/providers/product.service.js';

@Injectable()
export class DashboardService {
  constructor(
    private readonly orderService: OrderService,
    private readonly productService: ProductService,
  ) {}

  public getOrderSummary(query: dateRangeQuery) {
    return this.orderService.getOrderSummary(query);
  }

  public getRevenueChart(query: dateRangeQuery) {
    return this.orderService.getOrderStatsByPeriod(query);
  }

  public getPaymentMethodsTotal(query: dateRangeQuery) {
    return this.orderService.getOrderPaymentMethodTotal(query);
  }

  public getTopSaleProduct(query: dateRangeQuery) {
    return this.productService.topSaleProducts(query);
  }
}
// getOrderSummary
