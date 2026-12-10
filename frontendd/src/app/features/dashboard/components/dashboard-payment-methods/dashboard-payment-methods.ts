import { AfterViewInit, Component, ElementRef, Input, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Chart, registerables, ChartConfiguration } from 'chart.js';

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
export class DashboardPaymentMethods implements AfterViewInit {
  @ViewChild('donut')
  donut?: ElementRef<HTMLCanvasElement>;
  private chart?: Chart;

  ngAfterViewInit(): void {
    this.createChart();
  }

  private createChart() {
    const config: ChartConfiguration<'doughnut'> = {
      type: 'doughnut',
      data: {
        labels: ['KHQR', 'Cash', 'ABA'],
        datasets: [
          {
            label: 'test',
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
