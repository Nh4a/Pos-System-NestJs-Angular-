import { forwardRef, Module } from '@nestjs/common';
import { OrderController } from './order.controller.js';
import { OrderService } from './providers/order.service.js';
import { OrdersItemModule } from '../orders-item/orders-item.module.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Order } from './order.entity.js';
import { ProductModule } from '../product/product.module.js';
import { GetOrderSummaryProvider } from './providers/get-order-summary.provider.js';
import { GetOrderStatsByPeriodService } from './providers/get-order-stats-by-period.service.js';
import { GetOrderPaymentMethodTotals } from './providers/get-order-payment-method-totals.js';
import { DashboardModule } from '../dashboard/dashboard.module.js';

@Module({
  controllers: [OrderController],
  providers: [
    OrderService,
    GetOrderSummaryProvider,
    GetOrderStatsByPeriodService,
    GetOrderPaymentMethodTotals,
  ],
  exports: [OrderService],
  imports: [
    forwardRef(() => OrdersItemModule),
    forwardRef(()=> DashboardModule),
    TypeOrmModule.forFeature([Order]),
    forwardRef(()=>ProductModule),
  ],
})
export class OrdersModule {}
