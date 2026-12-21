import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { GetDateRang } from '../../dashboard/providers/get-date-rang.js';
import { dateRangeQuery } from '../../dashboard/dtos/order-summary-query.dto.js';
import { Repository } from 'typeorm';
import { Order } from '../order.entity.js';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class GetOrderPaymentMethodTotals {
  constructor(
    @InjectRepository(Order)
    private readonly orderRepo: Repository<Order>,
    private readonly getDateRangProvider: GetDateRang,
  ) {}

  public async getOrderPaymentMethodTotal(dto: dateRangeQuery) {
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
