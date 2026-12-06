import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  HourlyBarItem,
  ReceiptData,
  RecentTransactionItem,
  TimeframeOption,
  TopMenuItem,
} from '../../models/dashboard.model';
import { DashboardHeader } from '../../components/dashboard-header/dashboard-header';
import { DashboardKpiCards } from '../../components/dashboard-kpi-cards/dashboard-kpi-cards';
import { DashboardSalesVelocity } from '../../components/dashboard-sales-velocity/dashboard-sales-velocity';
import { DashboardPaymentMethods } from '../../components/dashboard-payment-methods/dashboard-payment-methods';
import { DashboardTopItems } from '../../components/dashboard-top-items/dashboard-top-items';
import { DashboardRecentTransactions } from '../../components/dashboard-recent-transactions/dashboard-recent-transactions';
import { DashboardRestockBanner } from '../../components/dashboard-restock-banner/dashboard-restock-banner';
import { DashboardQuickActions } from '../../components/dashboard-quick-actions/dashboard-quick-actions';
import { DashboardReceiptModal } from '../../components/dashboard-receipt-modal/dashboard-receipt-modal';
import { DashboardService } from '../../services/dashboard-service';

@Component({
  selector: 'app-dashboard-page',
  standalone: true,
  imports: [
    CommonModule,
    DashboardHeader,
    DashboardKpiCards,
    DashboardSalesVelocity,
    DashboardPaymentMethods,
    DashboardTopItems,
    DashboardRecentTransactions,
    DashboardRestockBanner,
    DashboardQuickActions,
    DashboardReceiptModal,
  ],
  templateUrl: './dashboard-page.html',
  styleUrl: './dashboard-page.css',
  host: {
    class: 'flex-1 flex flex-col min-h-0 min-w-0 w-full h-full overflow-hidden',
  },
})
export class DashboardPage implements OnInit {
  public dashboardService = inject(DashboardService);
  // Timeframe filter state
  public activeTimeframe = signal<TimeframeOption>('today');

  ngOnInit(): void {
    this.dashboardService.fetchRevenue();
  }

  // Date stepper state
  public currentDateIndex = signal<number>(0);
  public readonly dateList = [
    'Wed, July 2, 2025',
    'Tue, July 1, 2025',
    'Mon, June 30, 2025',
    'Sun, June 29, 2025',
  ];

  public currentDateLabel = computed(() => this.dateList[this.currentDateIndex()]);

  // Hourly chart active hover tooltip index
  public hoveredHourIndex = signal<number | null>(9); // 18:00 ($820.00 • 41 ord) in Figma

  // Thermal Receipt Modal
  public isReceiptModalOpen = signal<boolean>(false);
  public activeReceipt = signal<ReceiptData | null>(null);

  // Toast Feedback
  public toastMessage = signal<string | null>(null);
  private toastTimer: any = null;

  // Hourly velocity distribution data matching Figma exactly
  public readonly hourlyBars: HourlyBarItem[] = [
    { hour: '09:00', sales: 140, heightPct: 18, orders: 8, isPeak: false },
    { hour: '10:00', sales: 220, heightPct: 27, orders: 12, isPeak: false },
    { hour: '11:00', sales: 360, heightPct: 45, orders: 18, isPeak: false },
    { hour: '12:00', sales: 680, heightPct: 83, orders: 34, isPeak: true, label: 'Lunch Rush' },
    { hour: '13:00', sales: 520, heightPct: 64, orders: 26, isPeak: false },
    { hour: '14:00', sales: 260, heightPct: 32, orders: 13, isPeak: false },
    { hour: '15:00', sales: 200, heightPct: 25, orders: 10, isPeak: false },
    { hour: '16:00', sales: 280, heightPct: 35, orders: 14, isPeak: false },
    { hour: '17:00', sales: 440, heightPct: 54, orders: 22, isPeak: false },
    { hour: '18:00', sales: 820, heightPct: 100, orders: 41, isPeak: true, label: 'Dinner Peak' },
    { hour: '19:00', sales: 740, heightPct: 90, orders: 37, isPeak: false },
    { hour: '20:00', sales: 340, heightPct: 42, orders: 17, isPeak: false },
    { hour: '21:00', sales: 180, heightPct: 22, orders: 9, isPeak: false },
  ];

  // Top Selling Products matching Figma screenshot
  public readonly topMenuItems: TopMenuItem[] = [
    {
      rank: 1,
      name: 'Classic Cheeseburger',
      soldText: '48 sold',
      revenueText: '$431.52',
      stockCount: 45,
      stockLabel: '45 in stock',
      isLowStock: false,
      img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=120&q=80',
    },
    {
      rank: 2,
      name: 'Artisanal Cappuccino',
      soldText: '34 sold',
      revenueText: '$153.00',
      stockCount: 56,
      stockLabel: '56 in stock',
      isLowStock: false,
      img: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=120&q=80',
    },
    {
      rank: 3,
      name: 'French Fries',
      soldText: '31 sold',
      revenueText: '$108.19',
      stockCount: 82,
      stockLabel: '82 in stock',
      isLowStock: false,
      img: 'https://images.unsplash.com/photo-1576107232684-1279f3908594?auto=format&fit=crop&w=120&q=80',
    },
    {
      rank: 4,
      name: 'Belgian Waffle Combo',
      soldText: '22 sold',
      revenueText: '$176.00',
      stockCount: 4,
      stockLabel: '4 left (Low)',
      isLowStock: true,
      img: 'https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=120&q=80',
    },
    {
      rank: 5,
      name: 'Chocolate Milkshake',
      soldText: '19 sold',
      revenueText: '$80.75',
      stockCount: 3,
      stockLabel: '3 left (Low)',
      isLowStock: true,
      img: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=120&q=80',
    },
  ];

  // Recent Transactions feed matching Figma screenshot
  public readonly recentTransactions: RecentTransactionItem[] = [
    {
      id: '#ORDER-9812',
      isVip: true,
      customer: 'Jane Doe',
      itemsCount: '3 items',
      timeAgo: '2 mins ago',
      amount: '$28.50',
      tender: 'Cash',
      items: ['2x Classic Cheeseburger', '1x Artisanal Cappuccino'],
    },
    {
      id: '#ORDER-9811',
      isVip: false,
      customer: 'Walk-in Customer',
      itemsCount: '1 item',
      timeAgo: '6 mins ago',
      amount: '$14.20',
      tender: 'KHQR',
      items: ['1x Artisanal Cappuccino', '1x Chocolate Donut'],
    },
    {
      id: '#ORDER-9810',
      isVip: false,
      customer: 'Mike B.',
      itemsCount: '4 items',
      timeAgo: '11 mins ago',
      amount: '$42.00',
      tender: 'ABA Pay',
      items: ['2x Classic Cheeseburger', '2x French Fries'],
    },
    {
      id: '#ORDER-9809',
      isVip: false,
      customer: 'Sarah Connor',
      itemsCount: '2 items',
      timeAgo: '18 mins ago',
      amount: '$19.75',
      tender: 'Cash',
      items: ['1x Belgian Waffle Combo', '1x Iced Latte'],
    },
    {
      id: '#ORDER-9808',
      isVip: false,
      customer: 'Table 04 (Dine-in)',
      itemsCount: '5 items',
      timeAgo: '25 mins ago',
      amount: '$56.30',
      tender: 'ABA Pay',
      items: ['3x Classic Cheeseburger', '2x Chocolate Milkshake'],
    },
  ];

  /* ---------------- Interactive Controls ---------------- */

  public onTimeframeChange(tf: TimeframeOption): void {
    this.activeTimeframe.set(tf);
    if (tf === 'today') {
      this.currentDateIndex.set(0);
    } else if (tf === 'yesterday') {
      this.currentDateIndex.set(1);
    }
  }

  public onStepDate(offset: number): void {
    const nextIdx = this.currentDateIndex() + offset;
    if (nextIdx >= 0 && nextIdx < this.dateList.length) {
      this.currentDateIndex.set(nextIdx);
    }
  }

  public openReceipt(tx: RecentTransactionItem): void {
    const totalNum = parseFloat(tx.amount.replace('$', ''));
    const subtotal = (totalNum / 1.0825).toFixed(2);
    const tax = (totalNum - parseFloat(subtotal)).toFixed(2);

    this.activeReceipt.set({
      id: tx.id,
      customer: tx.customer,
      amount: tx.amount,
      tender: tx.tender,
      items: tx.items,
      subtotal,
      tax,
    });
    this.isReceiptModalOpen.set(true);
  }

  public closeReceipt(): void {
    this.isReceiptModalOpen.set(false);
    this.activeReceipt.set(null);
  }

  public printReceipt(): void {
    window.print();
  }

  public showToast(message: string): void {
    if (this.toastTimer) {
      clearTimeout(this.toastTimer);
    }
    this.toastMessage.set(message);
    this.toastTimer = setTimeout(() => {
      this.toastMessage.set(null);
    }, 2800);
  }
}
