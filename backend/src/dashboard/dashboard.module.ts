import { forwardRef, Module } from '@nestjs/common';
import { DashboardService } from './providers/dashboard.service.js';
import { DashboardController } from './dashboard.controller.js';
import { OrdersModule } from '../orders/orders.module.js';
import { GetDateRang } from './providers/get-date-rang.js';
import { ProductModule } from '../product/product.module.js';

@Module({
  providers: [DashboardService, GetDateRang],
  controllers: [DashboardController],
  imports: [forwardRef(() => OrdersModule), forwardRef(() => ProductModule)],
  exports: [GetDateRang],
})
export class DashboardModule {}
