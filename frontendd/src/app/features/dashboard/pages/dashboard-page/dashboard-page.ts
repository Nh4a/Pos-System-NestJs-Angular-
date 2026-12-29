import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardHeader } from '../../components/dashboard-header/dashboard-header';
import { DashboardKpiCards } from '../../components/dashboard-kpi-cards/dashboard-kpi-cards';
import { DashboardPaymentMethods } from '../../components/dashboard-payment-methods/dashboard-payment-methods';
import { DashboardTopItems } from '../../components/dashboard-top-items/dashboard-top-items';
import { DashboardQuickActions } from '../../components/dashboard-quick-actions/dashboard-quick-actions';
import { DashboardService } from '../../services/dashboard-service';
import { RevenueChart } from '../../components/revenue-chart/revenue-chart';

@Component({
  selector: 'app-dashboard-page',
  standalone: true,
  imports: [
    CommonModule,
    DashboardHeader,
    DashboardKpiCards,
    DashboardPaymentMethods,
    DashboardTopItems,
    DashboardQuickActions,
    RevenueChart,
  ],
  templateUrl: './dashboard-page.html',
  styleUrl: './dashboard-page.css',
  host: {
    class: 'flex-1 flex flex-col min-h-0 min-w-0 w-full h-full overflow-hidden',
  },
})
export class DashboardPage implements OnInit {
  public dashboardService = inject(DashboardService);

  ngOnInit(): void {
    this.dashboardService.fetchRevenue();
  }
}
