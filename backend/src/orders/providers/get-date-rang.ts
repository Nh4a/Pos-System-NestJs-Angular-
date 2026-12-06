import { BadRequestException, Injectable } from '@nestjs/common';
import { OrderSummaryQueryDto } from '../dtos/order-summary-query.dto.js';
import { TIME_ZONE } from '../../common/constants/date-time.constant.js';
import { DateTime } from 'luxon';

@Injectable()
export class GetDateRang {
  public getDateRang(query: OrderSummaryQueryDto) {
    const now = DateTime.now().setZone(TIME_ZONE);

    let currentEnd: DateTime;
    let currentStart: DateTime;
    let previousEnd: DateTime;
    let previousStart: DateTime;

    switch (query.period) {
      case 'today': {
        currentStart = now.startOf('day');
        currentEnd = currentStart.plus({ days: 1 });

        previousStart = currentStart.minus({ days: 1 });
        previousEnd = currentStart;

        break;
      }
      case 'week': {
        currentStart = now.startOf('week');
        currentEnd = currentStart.plus({ weeks: 1 });

        previousStart = currentStart.minus({ weeks: 1 });
        previousEnd = currentStart;

        break;
      }
      case 'month': {
        currentStart = now.startOf('month');
        currentEnd = currentStart.plus({ months: 1 });

        previousStart = currentStart.minus({ months: 1 });
        previousEnd = currentStart;

        break;
      }
      case 'year': {
        currentStart = now.startOf('year');
        currentEnd = currentStart.plus({ years: 1 });

        previousStart = currentStart.minus({ years: 1 });
        previousEnd = currentStart;

        break;
      }
      case 'custom': {
        if (!query.endDate || !query.startDate) {
          throw new BadRequestException(
            'startDate and endDate are required for custom period',
          );
        }

        currentStart = DateTime.fromISO(query.startDate, {
          zone: TIME_ZONE,
        }).startOf('day');

        const endDate = DateTime.fromISO(query.endDate, {
          zone: TIME_ZONE,
        }).startOf('day');

        if (!currentStart.isValid || !endDate.isValid) {
          throw new BadRequestException('Invalid date format');
        }

        if (currentStart > endDate) {
          throw new BadRequestException(
            'endDate must be after or equal to startDate',
          );
        }

        currentEnd = endDate.plus({ days: 1 });
        const durationDays = currentEnd.diff(currentStart, 'day').days;

        previousEnd = currentStart;
        previousStart = currentStart.minus({ days: durationDays });

        break;
      }
      default:
        throw new BadRequestException('Invalid period');
    }

    return {
      currentStart,
      currentEnd,
      previousStart,
      previousEnd,
    };
  }
}
