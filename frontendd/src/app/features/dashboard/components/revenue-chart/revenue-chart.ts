import {
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  effect,
  ElementRef,
  inject,
  OnDestroy,
  ViewChild,
} from '@angular/core';

import { Chart, ChartConfiguration, registerables } from 'chart.js';
import { DashboardService } from '../../services/dashboard-service';
import { RevenueChartData } from '../../models/dashboard.model';

Chart.register(...registerables);

@Component({
  selector: 'app-revenue-chart',
  standalone: true,
  imports: [],
  templateUrl: './revenue-chart.html',
  styleUrl: './revenue-chart.css',
})
export class RevenueChart implements AfterViewInit, OnDestroy {
  @ViewChild('revenueCanvas')
  canvas!: ElementRef<HTMLCanvasElement>;
  dashboardService = inject(DashboardService);

  chart?: Chart;

  constructor() {
    effect(() => {
      const dt = this.dashboardService.revenueChart();
      this.updateChart(dt.revenueList);
    });
  }

  ngAfterViewInit(): void {
    this.createChart();

    this.dashboardService.fetchRevenueChart('year');
  }

  createChart(): void {
    const config: ChartConfiguration<'bar'> = {
      type: 'bar',
      data: {
        labels: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        datasets: [
          {
            label: 'Revenue ($)',
            data: [120, 250, 180, 350, 420, 100, 300],
            backgroundColor: '#3B82F6',
            borderRadius: 2,
            barThickness: 30,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false,
          },
        },
        scales: {
          y: {
            beginAtZero: true,
          },
        },
      },
    };

    this.chart = new Chart(this.canvas.nativeElement, config);
  }

  ngOnDestroy(): void {
    this.chart?.destroy();
  }

  private updateChart(data: RevenueChartData[]) {
    if (!this.chart) return;

    this.chart.data.labels = data.map((item) => item.label);
    this.chart.data.datasets[0].data = data.map((item) => item.total);

    console.log('data', data);
    this.chart.update();
  }
}
