import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { GetDateRang } from './get-date-rang.js';
import { OrderSummaryQueryDto } from '../dtos/order-summary-query.dto.js';
import { LessThanOrEqual, MoreThanOrEqual, Or, Repository } from 'typeorm';
import { Order } from '../order.entity.js';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class GetOrderPaymentMethodTotals {
  constructor(
    @InjectRepository(Order)
    private readonly orderRepo: Repository<Order>,
    private readonly getDateRangProvider: GetDateRang,
  ) {}

  public async getOrderPaymentMethodTotal(dto: OrderSummaryQueryDto) {
    try {
      const { currentStart, currentEnd } =
        this.getDateRangProvider.getDateRang(dto);
      const result = await this.orderRepo.query(
        `
            SELECT  
                "paymentMethod", 
                count(*)::int AS totalOrders, 
                CAST(
                  sum(total+0.01) AS DECIMAL(12, 2)
                )::float AS totalBalance
            FROM orders
            WHERE "createdAt" >= $1 AND "createdAt" <= $2
            GROUP BY "paymentMethod";
        `,
        [currentStart, currentEnd],
      );

      return result;
    } catch (error) {
      console.log('getOrderPaymentMethodTotal : ', error);
      throw new InternalServerErrorException('Server error');
    }
  }
}
