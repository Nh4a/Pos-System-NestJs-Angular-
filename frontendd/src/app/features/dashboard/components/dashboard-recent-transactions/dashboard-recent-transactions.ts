import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RecentTransactionItem } from '../../models/dashboard.model';

@Component({
  selector: 'app-dashboard-recent-transactions',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard-recent-transactions.html',
  host: {
    class: 'block w-full h-full flex flex-col',
  },
})
export class DashboardRecentTransactions {
  @Input() public transactions: RecentTransactionItem[] = [];

  @Output() public viewReceipt = new EventEmitter<RecentTransactionItem>();
  @Output() public auditDrawer = new EventEmitter<void>();
  @Output() public viewAllOrders = new EventEmitter<void>();

  public onOpenReceipt(tx: RecentTransactionItem): void {
    this.viewReceipt.emit(tx);
  }

  public onAuditDrawer(): void {
    this.auditDrawer.emit();
  }

  public onViewAll(): void {
    this.viewAllOrders.emit();
  }
}
