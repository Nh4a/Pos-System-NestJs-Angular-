import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HourlyBarItem } from '../../models/dashboard.model';

@Component({
  selector: 'app-dashboard-sales-velocity',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard-sales-velocity.html',
  host: {
    class: 'block w-full h-full flex flex-col',
  },
})
export class DashboardSalesVelocity {
  @Input() public hourlyBars: HourlyBarItem[] = [];
  @Input() public hoveredIndex: number | null = 9;

  @Output() public hoverHour = new EventEmitter<number | null>();

  public onHover(idx: number | null): void {
    this.hoverHour.emit(idx);
  }
}
