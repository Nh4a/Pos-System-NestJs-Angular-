import { forwardRef, Module } from '@nestjs/common';
import { OrderController } from './order.controller.js';
import { OrderService } from './providers/order.service.js';
import { OrdersItemModule } from '../orders-item/orders-item.module.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Order } from './order.entity.js';
import { ProductModule } from '../product/product.module.js';
import { GetOrderSummaryProvider } from './providers/get-order-summary.provider.js';
import { GetCompletedOrderByDateService } from './providers/get-completed-order-by-date.service.js';
import { GetDateRang } from './providers/get-date-rang.js';
import { GetOrderStatsByPeriodService } from './providers/get-order-stats-by-period.service.js';

@Module({
  controllers: [OrderController],
  providers: [OrderService, GetOrderSummaryProvider, GetDateRang, GetCompletedOrderByDateService, GetOrderStatsByPeriodService],
  exports: [OrderService],
  imports: [
    forwardRef(() => OrdersItemModule),
    TypeOrmModule.forFeature([Order]),
    ProductModule,
  ],
})
export class OrdersModule {}
