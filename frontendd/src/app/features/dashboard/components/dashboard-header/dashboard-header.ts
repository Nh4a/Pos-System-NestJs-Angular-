import {
  Component,
  computed,
  effect,
  ElementRef,
  EventEmitter,
  inject,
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
import { DashboardService } from '../../services/dashboard-service';
import { DateFormatPipe } from '../../../../pipes/date-format-pipe';
import { AuthService } from '../../../auth/auth-service';
@Component({
  selector: 'app-dashboard-header',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, DateFormatPipe],
  templateUrl: './dashboard-header.html',
  host: {
    class: 'block w-full',
  },
})
export class DashboardHeader {
  public authService = inject(AuthService)
  private dashboardService = inject(DashboardService);
  @ViewChild('dateFrom')
  private dateFromInput?: ElementRef<HTMLInputElement>;
  @ViewChild('dateTo')
  private dateToInput?: ElementRef<HTMLInputElement>;
  public dateStart: Date = new Date();
  public dateEnd: Date = new Date();

  public applyCustomsDateRang() {
    if (this.dateEnd < this.dateStart) {
      return alert('Date end must after start date');
    } else {
      this.dashboardService.fetchAll(this.activeTimeframe(), this.dateStart, this.dateEnd);
    }
  }
  public openDateFromInput() {
    console.log(this.dateFromInput);
    if (!this.dateFromInput) return;

    this.dateFromInput.nativeElement.showPicker();
  }
  public openDateToInput() {
    console.log(this.dateToInput);
    if (!this.dateToInput) return;

    this.dateToInput.nativeElement.showPicker();
  }

  constructor() {
    effect(() => {
      if (this.activeTimeframe() === 'custom') {
        this.dateFromInput?.nativeElement.showPicker();
      } else {
        this.dashboardService.fetchAll(this.activeTimeframe());
      }
    });
  }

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
