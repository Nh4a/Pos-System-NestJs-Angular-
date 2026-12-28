import { BadRequestException, Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Order } from '../order.entity.js';
import { InjectRepository } from '@nestjs/typeorm';
import { dateRangeQuery } from '../../dashboard/dtos/order-summary-query.dto.js';
import { DateTime } from 'luxon';
import { TIME_ZONE } from '../../common/constants/date-time.constant.js';
import { GetDateRang } from '../../dashboard/providers/get-date-rang.js';
import { OrderStatsResponse } from '../dtos/responses/order-stats.dto.js';

@Injectable()
export class GetOrderStatsByPeriodService {
  constructor(
    @InjectRepository(Order)
    private readonly orderRepo: Repository<Order>,
    private readonly getDateRangProvider: GetDateRang,
  ) {}

  public async getOrderStatsByPeriod(
    dateRangeQuery: dateRangeQuery,
  ) {
    try {
      const period = this.getOrderStats(dateRangeQuery);
      const { currentStart, currentEnd } =
        this.getDateRangProvider.getDateRang(dateRangeQuery);

      console.log(dateRangeQuery);
      const result = (await this.orderRepo.query(
        `
          SELECT 
            COUNT(*) AS "totalOrder", SUM("total") AS total,
            TO_CHAR(
              DATE_TRUNC($1, "createdAt"),
              CASE $1
                WHEN 'hours' THEN 'HH24'
                WHEN 'day' THEN 'DD'
                WHEN 'month' THEN 'Mon'
              END
            ) AS label
          FROM orders
          WHERE 
            "createdAt" >= $2 AND "createdAt" < $3
          GROUP BY DATE_TRUNC($1, "createdAt");
        `,
        [period, currentStart, currentEnd],
      )) as OrderStatsResponse[];

      console.log('revenue : ', result)
      return {
        groupBy: period,
        revenueList: result.map((item) => {
          return {
            ...item,
            total: Number(item.total),
            totalOrder: Number(item.totalOrder),
          };
        }),
      };
    } catch (error) {
      console.error('getOrderStatsByPeriodService', error);
    }
  }

  public getOrderStats(query: dateRangeQuery) {
    let groupBy: 'hours' | 'day' | 'month' = 'hours';

    switch (query?.period ?? 'today') {
      case 'today':
        groupBy = 'hours';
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
          groupBy = 'hours';
        } else if (diffDays <= 120) {
          groupBy = 'day';
        } else {
          groupBy = 'month';
        }

        break;
      }
    }

    return groupBy;
  }

  // tomorow implement query from database
}
