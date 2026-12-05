import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard-payment-methods',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard-payment-methods.html',
  host: {
    class: 'block w-full h-full flex flex-col',
  },
})
export class DashboardPaymentMethods {
  @Input() public totalAmount: string = '$3,482.50';
  @Input() public totalTxns: number = 148;
  @Input() public drawerFloat: string = '+$250.00 Float';
}
