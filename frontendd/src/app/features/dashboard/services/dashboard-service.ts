import { ChangeDetectorRef, computed, inject, Injectable, signal } from '@angular/core';
import { GrossRevenue } from '../models/dashboard.model';
import { HttpClient, HttpParams } from '@angular/common/http';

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
    const query = new HttpParams();
    query.append('period', period);
    if (startDate && endDate) {
      query.append('startDate', startDate);
      query.append('endDate', endDate);
    }
    query.append('period', period);
    // ?period=${period}?startDate=${startDate??null}?endDate=${endDate??null}
    this.httpClient.get<GrossRevenue>(this.API_URL + `order-summary`, { params: query }).subscribe({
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
