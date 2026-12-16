import {
  AfterViewInit,
  Component,
  effect,
  ElementRef,
  inject,
  Input,
  OnInit,
  ViewChild,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Chart, registerables, ChartConfiguration } from 'chart.js';
import { DashboardService } from '../../services/dashboard-service';

Chart.register(...registerables);
@Component({
  selector: 'app-dashboard-payment-methods',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard-payment-methods.html',
  host: {
    class: 'block w-full h-full flex flex-col',
  },
})
export class DashboardPaymentMethods implements AfterViewInit, OnInit {
  @ViewChild('donut')
  donut?: ElementRef<HTMLCanvasElement>;
  private chart?: Chart;
  public dashboardService = inject(DashboardService);

  constructor() {
    effect(() => {
      const data = this.dashboardService.paymentMethodChartData();
      if (data.length === 0) return;
      this.updateChart(
        data.map((item) => item.paymentMethod),
        data.map((item) => item.totalbalance),
      );
    });
  }

  ngAfterViewInit(): void {
    this.createChart();
  }
  ngOnInit() {
    this.dashboardService.fetchOrderPaymentMethods();
  }

  private updateChart(labels: string[], data: number[]) {
    if (!this.chart) return;
    this.chart.data.labels = [...labels];
    this.chart.data.datasets[0].data = [...data];

    this.chart.update();
  }

  private createChart() {
    const config: ChartConfiguration<'doughnut'> = {
      type: 'doughnut',
      data: {
        labels: ['KHQR', 'Cash', 'ABA'],
        datasets: [
          {
            label: 'Balance',
            data: [10, 12, 18],
            backgroundColor: ['rgb(255, 99, 132)', 'rgb(54, 162, 235)', 'rgb(255, 205, 86)'],
            hoverOffset: 4,
          },
        ],
      },
    };
    if (this.donut) {
      this.chart = new Chart(this.donut.nativeElement, config);
    }
  }
  @Input()
  public totalAmount: string = '$3,482.50';
  @Input() public totalTxns: number = 148;
  @Input() public drawerFloat: string = '+$250.00 Float';
}
