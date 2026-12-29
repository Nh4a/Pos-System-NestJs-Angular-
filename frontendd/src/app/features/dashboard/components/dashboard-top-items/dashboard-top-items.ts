import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { DashboardService } from '../../services/dashboard-service';

@Component({
  selector: 'app-dashboard-top-items',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard-top-items.html',
  host: {
    class: 'block w-full h-full flex flex-col',
  },
})
export class DashboardTopItems implements OnInit {
  public dashboardService = inject(DashboardService);

  ngOnInit(): void {
    this.dashboardService.fetchTopSaleProducts();
  }
}
