export type TimeframeOption = 'today' | 'week' | 'month' | 'year' | 'custom';

export interface HourlyBarItem {
  hour: string;
  sales: number;
  heightPct: number;
  orders: number;
  isPeak: boolean;
  label?: string;
}

export interface RevenueChartReponse {
  groupBy: string;
  revenueList: RevenueChartData[];
}
export interface RevenueChartData {
  totalorder: number;
  total: number;
  label: string;
}

export interface GrossRevenue {
  current: RevenueData;
  previous: RevenueData;
  comparison: {
    difference: number;
    percentage: number;
    trend: 'up' | 'down' | 'unchange';
  };
}

interface RevenueData {
  orderCount: number;
  revenue: number;
  startDate: Date;
  endDate: Date;
}

export interface TopMenuItem {
  rank: number;
  name: string;
  soldText: string;
  revenueText: string;
  stockCount: number;
  stockLabel: string;
  isLowStock?: boolean;
  img: string;
}

export interface RecentTransactionItem {
  id: string;
  isVip?: boolean;
  customer: string;
  itemsCount: string;
  timeAgo: string;
  amount: string;
  tender: 'Cash' | 'ABA Pay' | 'KHQR';
  items: string[];
}

export interface ReceiptData {
  id: string;
  customer: string;
  amount: string;
  tender: string;
  items: string[];
  subtotal: string;
  tax: string;
}

export interface PaymentChannelBreakdown {
  cash: { amount: string; count: number; percent: number };
  aba: { amount: string; count: number; percent: number };
  khqr: { amount: string; count: number; percent: number };
  totalAmount: string;
  totalTxns: number;
  drawerFloat: string;
}

export interface PaymentMethodChart {
  paymentMethod: string;
  totalorders: number;
  totalbalance: number;
}
export interface TopSaleProduct {
  productId: number;
  productName: string;
  sold: number;
  imageUrl?: string;
  stockQty: number;
  revenue: number;
}
