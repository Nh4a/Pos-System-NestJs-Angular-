import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TimeframeOption } from '../../models/dashboard.model';

@Component({
  selector: 'app-dashboard-header',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard-header.html',
  host: {
    class: 'block w-full',
  },
})
export class DashboardHeader {
  @Input() public currentDateLabel: string = 'Wed, July 2, 2025';
  @Input() public activeTimeframe: TimeframeOption = 'today';
  @Input() public canStepNext: boolean = false;

  @Output() public timeframeChange = new EventEmitter<TimeframeOption>();
  @Output() public stepDate = new EventEmitter<number>();
  @Output() public openRegister = new EventEmitter<void>();

  public onSetTimeframe(tf: TimeframeOption): void {
    this.timeframeChange.emit(tf);
  }

  public onStepDate(offset: number): void {
    this.stepDate.emit(offset);
  }

  public onOpenRegister(): void {
    this.openRegister.emit();
  }
}
