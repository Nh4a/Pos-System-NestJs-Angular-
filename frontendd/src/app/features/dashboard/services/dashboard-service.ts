import { ChangeDetectorRef, computed, inject, Injectable, signal } from '@angular/core';
import { GrossRevenue, RevenueChartData } from '../models/dashboard.model';
import { HttpClient, HttpParams } from '@angular/common/http';
import { RevenueChart } from '../components/revenue-chart/revenue-chart';

@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  private readonly httpClient = inject(HttpClient);
  public grossRevenue = signal<GrossRevenue | null>(null);
  private API_URL = 'http://localhost:3000/api/dashboard/';
  public revenueChart = signal<RevenueChartData[]>([]);

  public fetchRevenue(
    period: 'today' | 'week' | 'month' | 'year' | 'custom' = 'year',
    startDate?: string,
    endDate?: string,
  ) {
    let params = new HttpParams().set('period', period);

    if (startDate && endDate) {
      params = params.set('startDate', startDate).set('endDate', endDate);
    }
    this.httpClient.get<GrossRevenue>(this.API_URL + `order-summary`, { params }).subscribe({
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

  public fetchRevenueChart(
    period: 'today' | 'week' | 'month' | 'year' | 'custom' = 'year',
    startDate?: string,
    endDate?: string,
  ) {
    let params = new HttpParams().set('period', period);

    if (startDate && endDate) {
      params = params.set('startDate', startDate).set('endDate', endDate);
    }

    this.httpClient.get<RevenueChartData[]>(this.API_URL + 'revenue-chart', { params }).subscribe({
      next: (response) => {
        console.log('revenue chart', response);
        this.revenueChart.set(response);
        console.log(this.revenueChart);
      },
      error: (er) => {
        console.error(er);
      },
    });
  }
}
