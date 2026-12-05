import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReceiptData } from '../../models/dashboard.model';

@Component({
  selector: 'app-dashboard-receipt-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard-receipt-modal.html',
})
export class DashboardReceiptModal {
  @Input() public isOpen: boolean = false;
  @Input() public receipt: ReceiptData | null = null;
  @Input() public currentDateLabel: string = 'Wed, July 2, 2025';

  @Output() public close = new EventEmitter<void>();
  @Output() public print = new EventEmitter<void>();

  public onClose(): void {
    this.close.emit();
  }

  public onPrint(): void {
    this.print.emit();
  }
}
