import { IsDateString, IsIn, isIn, IsOptional } from 'class-validator';

export class OrderSummaryQueryDto {
  @IsOptional()
  @IsIn(['today', 'week', 'month', 'year', 'custom'])
  period: string = 'today';

  @IsOptional()
  @IsDateString()
  startDate: string;

  @IsOptional()
  @IsDateString()
  endDate: string;
}
