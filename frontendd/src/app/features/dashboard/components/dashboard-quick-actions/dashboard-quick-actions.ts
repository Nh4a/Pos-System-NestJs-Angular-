import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard-quick-actions',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard-quick-actions.html',
  host: {
    class: 'block w-full',
  },
})
export class DashboardQuickActions {
  @Output() public exportCsv = new EventEmitter<void>();

  public onExportCsv(): void {
    this.exportCsv.emit();
  }
}
