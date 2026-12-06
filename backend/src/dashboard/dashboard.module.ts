import { Module } from '@nestjs/common';
import { DashboardService } from './providers/dashboard.service.js';
import { DashboardController } from './dashboard.controller.js';
import { OrdersModule } from '../orders/orders.module.js';

@Module({
  providers: [DashboardService],
  controllers: [DashboardController],
  imports: [OrdersModule]
})
export class DashboardModule {}
