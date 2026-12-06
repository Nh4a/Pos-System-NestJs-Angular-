import { ChangeDetectorRef, computed, inject, Injectable, signal } from '@angular/core';
import { GrossRevenue } from '../models/dashboard.model';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  private readonly httpClient = inject(HttpClient);
  public grossRevenue = signal<GrossRevenue | null>(null);
  private API_URL = 'http://localhost:3000/api/dashboard/';

  public fetchRevenue(
    period: 'today' | 'week' | 'month' | 'year' | 'custom' = 'today',
    startDate?: string,
    endDate?: string,
  ) {
    this.httpClient
      .get<GrossRevenue>(
        this.API_URL +
          `order-summary?period=${period}?
        startDate=${startDate}?endDate=${endDate}`,
      )
      .subscribe({
        next: (response) => {
          this.grossRevenue.set(response);
          console.log(this.grossRevenue());
        },
      });
  }

  public aov = computed(() => {
    const gross = this.grossRevenue();
    if (gross?.current?.revenue && gross?.current?.orderCount)
      return gross?.current?.revenue / gross?.current?.orderCount;

    return 0;
  });
}
