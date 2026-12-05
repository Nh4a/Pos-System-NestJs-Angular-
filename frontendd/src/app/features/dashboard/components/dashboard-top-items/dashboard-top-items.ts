import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TopMenuItem } from '../../models/dashboard.model';

@Component({
  selector: 'app-dashboard-top-items',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard-top-items.html',
  host: {
    class: 'block w-full h-full flex flex-col',
  },
})
export class DashboardTopItems {
  @Input() public items: TopMenuItem[] = [];
}
