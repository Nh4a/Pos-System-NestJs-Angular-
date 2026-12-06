import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { DashboardService } from '../../services/dashboard-service';

@Component({
  selector: 'app-dashboard-kpi-cards',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard-kpi-cards.html',
  host: {
    class: 'block w-full',
  },
})
export class DashboardKpiCards {
  public dashboardService = inject(DashboardService);

  @Input() public grossRevenue: string = '$3,482.50';
  @Input() public revenueDelta: string = '+14.2%';
  @Input() public revenueSub: string = 'vs yesterday ($3,049.20)';

  @Input() public completedOrders: string = '148';
  @Input() public ordersDelta: string = '+8.0% peak';
  @Input() public avgTicketSize: string = '$23.53';

  @Input() public avgOrderValue: string = '$23.53';
  @Input() public aovDelta: string = '+4.5% upsell';
  @Input() public aovBenchmark: string = '$22.00/order';

  @Input() public restockCount: number = 4;
  @Input() public restockSub: string = '2 out of stock, 2 critically low (≤ 5)';
}
