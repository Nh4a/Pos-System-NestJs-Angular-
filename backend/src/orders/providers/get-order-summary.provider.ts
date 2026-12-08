import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { Order } from '../order.entity.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { OrderSummaryQueryDto } from '../dtos/order-summary-query.dto.js';
import { DateTime } from 'luxon';
import { TIME_ZONE } from '../../common/constants/date-time.constant.js';
import { GetDateRang } from './get-date-rang.js';

@Injectable()
export class GetOrderSummaryProvider {
  constructor(
    @InjectRepository(Order)
    private readonly orderRepository: Repository<Order>,

    private readonly getDateRangProvider: GetDateRang,
  ) {}

  public async execute(getOrderSummaryDto: OrderSummaryQueryDto) {
    console.log('execute(getOrderSummaryDto: OrderSummaryQueryDto)', getOrderSummaryDto)
    const { currentEnd, currentStart, previousEnd, previousStart } =
      this.getDateRangProvider.getDateRang(getOrderSummaryDto);

    const [current, previous] = await Promise.all([
      this.getOrderStatistics(currentStart, currentEnd),
      this.getOrderStatistics(previousStart, previousEnd),
    ]);

    const diff = current.revenue - previous.revenue;
    const orderDiff = current.orderCount - previous.orderCount;
    const percentage =
      previous.revenue > 0
        ? Number(((diff / previous.revenue) * 100).toFixed(2))
        : 0;
    const orderPercentage =
      previous.order > 0
        ? Number(((orderDiff / previous.orderCount) * 100).toFixed(2))
        : 0;

    return {
      current: {
        ...current,
        startDate: currentStart.toISO(),
        endDate: currentEnd.toISO(),
      },
      previous: {
        ...previous,
        startDate: previousStart.toISO(),
        endDate: previousEnd.toISO(),
      },
      comparison: {
        difference: diff,
        orderPercentage,
        percentage,
        trend: diff > 0 ? 'up' : diff < 0 ? 'down' : 'unchange',
      },
    };
  }

  private async getOrderStatistics(startDate: DateTime, endDate: DateTime) {
    try {
      const result = await this.orderRepository.query(
        `
            SELECT
                COUNT(*) AS "orderCount",
                COALESCE(SUM(total), 0) AS revenue
            FROM orders
            WHERE "createdAt" >= $1 AND "createdAt" < $2
        `,
        [startDate, endDate],
      );
      console.log('result', result);
      return result[0];
      //   return result;
    } catch (error) {
      console.error(error);
      throw new InternalServerErrorException('Server error');
    }
  }
}
