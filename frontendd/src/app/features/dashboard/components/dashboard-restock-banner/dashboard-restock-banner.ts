import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard-restock-banner',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard-restock-banner.html',
  host: {
    class: 'block w-full',
  },
})
export class DashboardRestockBanner {
  @Input() public title: string = 'Urgent Restock Action Required';
}
