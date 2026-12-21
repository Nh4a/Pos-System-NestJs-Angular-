import {
  Component,
  computed,
  ElementRef,
  EventEmitter,
  Input,
  Output,
  signal,
  ViewChild,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TimeframeOption } from '../../models/dashboard.model';
import { FormsModule } from '@angular/forms';
import { DateTime } from 'luxon';

@Component({
  selector: 'app-dashboard-header',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './dashboard-header.html',
  host: {
    class: 'block w-full',
  },
})
export class DashboardHeader {
  @ViewChild('dateFrom')
  private dateFromInput?: ElementRef<HTMLInputElement>;
  public dateStart?: string = DateTime.fromJSDate(new Date(), {
    zone: 'Asia/Phnom_Penh',
  }).toFormat('dd-mm-yyyy');
  public dateEnd?: Date;

  public openDateFromInput() {
    console.log(this.dateFromInput);
    if (!this.dateFromInput) return;

    this.dateFromInput.nativeElement.showPicker();
  }

  dateRangeFilter = computed(() => {
    const now = DateTime.now().setZone('Asia/Phnom_Penh');

    let start: DateTime;
    let end: DateTime;

    switch (this.activeTimeframe()) {
      case 'today': {
        start = now.startOf('day');
        end = now.endOf('day');
        break;
      }

      case 'yesterday': {
        start = now.minus({ day: 1 }).startOf('day');
        end = now.minus({ day: 1 }).endOf('day');
        break;
      }

      case 'month': {
        start = now.startOf('month');
        end = now.endOf('month');
        break;
      }

      default: {
        start = now.startOf('day');
        end = now.endOf('day');
      }
    }

    console.log({
      start: start.toISO(),
      end: end.toISO(),
    });

    return {
      start: start.toISO(),
      end: end.toISO(),
    };
  });

  @Input()
  public currentDateLabel: string = 'Wed, July 2, 2025';
  public activeTimeframe = signal<TimeframeOption>('today');
  @Input() public canStepNext: boolean = false;
  @Output() public timeframeChange = new EventEmitter<TimeframeOption>();
  @Output() public stepDate = new EventEmitter<number>();
  @Output() public openRegister = new EventEmitter<void>();

  public onSetTimeframe(tf: TimeframeOption): void {
    this.activeTimeframe.update((item) => (item = tf));
  }

  public onStepDate(offset: number): void {
    this.stepDate.emit(offset);
  }

  public onOpenRegister(): void {
    this.openRegister.emit();
  }
}
