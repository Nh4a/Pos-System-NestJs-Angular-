import { Controller, Get, Param, Query } from '@nestjs/common';
import { DashboardService } from './providers/dashboard.service.js';
import { dateRangeQuery } from './dtos/order-summary-query.dto.js';

@Controller('api/dashboard')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @Get('order-summary')
  public get(@Query() getOrderSummaryDto: dateRangeQuery) {
    return this.dashboardService.getOrderSummary(getOrderSummaryDto);
  }

  @Get('revenue-chart')
  public getRevenueChart(@Query() getOrderSummaryDto: dateRangeQuery) {
    return this.dashboardService.getRevenueChart(getOrderSummaryDto);
  }

  @Get('order-payment-method-total')
  public getPaymentMethodTotal(@Query() getOrderSummaryDto: dateRangeQuery) {
    return this.dashboardService.getPaymentMethodsTotal(getOrderSummaryDto);
  }

  @Get('top-sale-products')
  public getTopSaleProduct(@Query() getOrderSummaryDto: dateRangeQuery) {
    return this.dashboardService.getTopSaleProduct(getOrderSummaryDto);
  }
}
