
export type UserRole = 'SUPPLIER' | 'RESELLER' | 'LOGISTICS' | 'ADMIN';

export interface Product {
  id: string;
  name: string;
  category: string;
  basePrice: number;
  suggestedMarkup: number;
  stock: number;
  supplierId: string;
  image: string;
  rating: number;
  demandTrend: 'rising' | 'stable' | 'falling';
}

export interface Order {
  id: string;
  productId: string;
  resellerId: string;
  customerId: string;
  amount: number;
  status: 'PENDING' | 'SHIPPED' | 'DELIVERED' | 'RETURNED' | 'CANCELLED' | 'RTO_RISK';
  createdAt: string;
  rtoProbability: number; // 0 to 100
  locationTier: string;
}

export interface AIAnalysis {
  demandForecast: { month: string; predicted: number; actual: number }[];
  rtoInsights: { reason: string; percentage: number }[];
  logisticsEfficiency: number;
}
