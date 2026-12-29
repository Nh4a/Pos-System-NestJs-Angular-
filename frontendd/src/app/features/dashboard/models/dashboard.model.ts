export type TimeframeOption = 'today' | 'week' | 'month' | 'year' | 'custom';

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
