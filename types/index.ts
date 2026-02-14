export interface SalesDataPoint {
  price: number;
  quantity: number;
  date: string;
}

export interface AnalysisRequest {
  productName: string;
  salesData: SalesDataPoint[];
}

export interface PriceRecommendation {
  minPrice: number;
  maxPrice: number;
  optimalPrice: number;
  expectedUplift: number; // percentage
  currentRevenue: number;
  projectedRevenue: number;
}

export interface AnalysisResult {
  id: string;
  status: "pending" | "processing" | "completed" | "failed";
  productName: string;
  salesData: SalesDataPoint[];
  revenueCurve?: Array<{
    price: number;
    revenue: number;
    demand: number;
  }>;
  recommendation?: PriceRecommendation;
  createdAt: string;
  completedAt?: string;
  error?: string;
}

export interface UserSubscription {
  hasActiveSubscription: boolean;
  trialUsed: boolean;
  analysisCount: number;
  plan: "free" | "premium";
}
