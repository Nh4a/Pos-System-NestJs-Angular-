import { BadRequestException, Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Order } from '../order.entity.js';
import { InjectRepository } from '@nestjs/typeorm';
import { OrderSummaryQueryDto } from '../dtos/order-summary-query.dto.js';
import { DateTime } from 'luxon';
import { TIME_ZONE } from '../../common/constants/date-time.constant.js';

@Injectable()
export class GetOrderStatsByPeriodService {
  constructor(
    @InjectRepository(Order)
    private readonly orderRepo: Repository<Order>,
  ) {}

  public getOrderStats(query: OrderSummaryQueryDto) {
    let groupBy: 'hour' | 'day' | 'month' = 'hour';

    switch (query.period) {
      case 'today':
        groupBy = 'hour';
        break;

      case 'week':
      case 'month':
        groupBy = 'day';
        break;

      case 'year':
        groupBy = 'month';
        break;

      case 'custom': {
        if (!query.startDate || !query.endDate) {
          throw new BadRequestException('StartDate and EndDate are required');
        }

        const startDate = DateTime.fromISO(query.startDate, {
          zone: TIME_ZONE,
        });

        const endDate = DateTime.fromISO(query.endDate, {
          zone: TIME_ZONE,
        });

        if (!startDate.isValid || !endDate.isValid) {
          throw new BadRequestException('Invalid date format');
        }

        if (startDate >= endDate) {
          throw new BadRequestException('Start date must be before end date');
        }

        const diffDays = endDate.diff(startDate, 'days').days;

        if (diffDays <= 3) {
          groupBy = 'hour';
        } else if (diffDays <= 120) {
          groupBy = 'day';
        } else {
          groupBy = 'month';
        }

        break;
      }
    }

    return {
      groupBy,
    };
  }

  // tomorow implement query from database
}
