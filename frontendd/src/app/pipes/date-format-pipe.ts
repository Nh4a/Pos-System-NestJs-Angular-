import { Pipe, PipeTransform } from '@angular/core';
import { DateTime } from 'luxon';

@Pipe({
  name: 'dateFormat',
})
export class DateFormatPipe implements PipeTransform {
  transform(value: string): unknown {
    return DateTime.fromJSDate(new Date(value), { zone: 'Asia/Phnom_Penh' }).toFormat('dd-MM-yyyy');
  }
}
