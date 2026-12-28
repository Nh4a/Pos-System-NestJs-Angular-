import { ChangeDetectorRef, computed, inject, Injectable, signal } from '@angular/core';
import {
  GrossRevenue,
  PaymentMethodChart,
  RevenueChartData,
  RevenueChartReponse,
  TopSaleProduct,
} from '../models/dashboard.model';
import { HttpClient, HttpParams } from '@angular/common/http';
import { RevenueChart } from '../components/revenue-chart/revenue-chart';

@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  private readonly httpClient = inject(HttpClient);
  public grossRevenue = signal<GrossRevenue | null>(null);
  private API_URL = 'http://localhost:3000/api/dashboard/';
  public revenueChart = signal<RevenueChartReponse>({ groupBy: '', revenueList: [] });
  public paymentMethodChartData = signal<PaymentMethodChart[]>([]);
  public topSaleProduct = signal<TopSaleProduct[]>([]);

  public fetchRevenue(
    period: 'today' | 'week' | 'month' | 'year' | 'custom' = 'today',
    startDate?: Date,
    endDate?: Date,
  ) {
    let params = new HttpParams().set('period', period);

    if (startDate && endDate) {
      params = params
        .set('startDate', startDate.toLocaleString())
        .set('endDate', endDate.toLocaleString());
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
      return (
        Math.round((gross?.current?.revenue / gross?.current?.orderCount) * 100) / 100
      ).toFixed(2);

    return 0;
  });

  public totalOrderBalance = computed(() => {
    const result = this.paymentMethodChartData();
    return result.reduce((prev, current) => prev + current.totalbalance, 0);
  });

  public caculatePercenTag(x: number) {
    return Math.round((x / this.totalOrderBalance()) * 100);
  }

  public fetchRevenueChart(
    period: 'today' | 'week' | 'month' | 'year' | 'custom' = 'today',
    startDate?: Date,
    endDate?: Date,
  ) {
    console.log('fetch revenue => ', period);
    let params = new HttpParams().set('period', period);

    if (startDate && endDate) {
      params = params
        .set('startDate', startDate.toLocaleString())
        .set('endDate', endDate.toLocaleString());
    }

    this.httpClient.get<RevenueChartReponse>(this.API_URL + 'revenue-chart', { params }).subscribe({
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
  public fetchOrderPaymentMethods(
    period: 'today' | 'week' | 'month' | 'year' | 'custom' = 'today',
    startDate?: Date,
    endDate?: Date,
  ) {
    let params = new HttpParams().set('period', period);

    if (startDate && endDate) {
      params = params
        .set('startDate', startDate.toLocaleString())
        .set('endDate', endDate.toLocaleString());
    }

    this.httpClient
      .get<PaymentMethodChart[]>(this.API_URL + 'order-payment-method-total', { params })
      .subscribe({
        next: (response) => {
          this.paymentMethodChartData.set(response);
          console.log('paymentMethodChartData', this.paymentMethodChartData());
        },
        error: (er) => {
          console.error(er);
        },
      });
  }
  public fetchTopSaleProducts(
    period: 'today' | 'week' | 'month' | 'year' | 'custom' = 'today',
    startDate?: Date,
    endDate?: Date,
  ) {
    let params = new HttpParams().set('period', period);

    if (startDate && endDate) {
      params = params
        .set('startDate', startDate.toLocaleString())
        .set('endDate', endDate.toLocaleString());
    }

    this.httpClient
      .get<TopSaleProduct[]>(this.API_URL + 'top-sale-products', { params })
      .subscribe({
        next: (response) => {
          this.topSaleProduct.set(response);
          console.log('topSaleProduct', this.topSaleProduct());
        },
        error: (er) => {
          console.error(er);
        },
      });
  }
  public fetchAll(
    period: 'today' | 'week' | 'month' | 'year' | 'custom' = 'today',
    startDate?: Date,
    endDate?: Date,
  ) {
    this.fetchOrderPaymentMethods(period, startDate, endDate);
    this.fetchRevenue(period, startDate, endDate);
    this.fetchRevenueChart(period, startDate, endDate);
    this.fetchTopSaleProducts(period, startDate, endDate);
  }
}
