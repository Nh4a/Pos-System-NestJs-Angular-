import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardService } from '../../services/dashboard-service';

@Component({
  selector: 'app-dashboard-kpi-cards',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard-kpi-cards.html',
  host: {
    class: 'block w-full',
  },
})
export class DashboardKpiCards {
  public dashboardService = inject(DashboardService);
}
