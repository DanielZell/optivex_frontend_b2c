import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { AnalysisResult } from "@/types";

// Mock storage for analyses
const mockAnalyses: Record<string, AnalysisResult> = {};

// Helper to generate mock revenue curve data
function generateMockRevenueCurve(salesData: any[]) {
  const avgPrice = salesData.reduce((sum, d) => sum + d.price, 0) / salesData.length;
  const avgQuantity = salesData.reduce((sum, d) => sum + d.quantity, 0) / salesData.length;
  
  return Array.from({ length: 20 }, (_, i) => {
    const price = avgPrice * (0.5 + i * 0.1);
    const demand = avgQuantity * Math.exp(-0.15 * i);
    return {
      price: Math.round(price * 100) / 100,
      revenue: Math.round(price * demand * 100) / 100,
      demand: Math.round(demand),
    };
  });
}

// Helper to calculate recommendation
function generateMockRecommendation(salesData: any[], revenueCurve: any[]) {
  const currentRevenue = salesData.reduce((sum, d) => sum + d.price * d.quantity, 0);
  const maxRevenuePoint = revenueCurve.reduce((max, point) => 
    point.revenue > max.revenue ? point : max
  );
  
  return {
    minPrice: maxRevenuePoint.price * 0.9,
    maxPrice: maxRevenuePoint.price * 1.1,
    optimalPrice: maxRevenuePoint.price,
    expectedUplift: ((maxRevenuePoint.revenue - currentRevenue) / currentRevenue) * 100,
    currentRevenue,
    projectedRevenue: maxRevenuePoint.revenue,
  };
}

export async function POST(req: NextRequest) {
  const session = await auth();
  
  if (!session?.user?.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { productName, salesData } = await req.json();
  
  const analysisId = `analysis_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  
  // Create initial analysis
  const analysis: AnalysisResult = {
    id: analysisId,
    status: "pending",
    productName,
    salesData,
    createdAt: new Date().toISOString(),
  };
  
  mockAnalyses[analysisId] = analysis;
  
  // Simulate processing (in real app, this would be async backend processing)
  setTimeout(() => {
    const revenueCurve = generateMockRevenueCurve(salesData);
    const recommendation = generateMockRecommendation(salesData, revenueCurve);
    
    mockAnalyses[analysisId] = {
      ...mockAnalyses[analysisId],
      status: "completed",
      revenueCurve,
      recommendation,
      completedAt: new Date().toISOString(),
    };
  }, 3000); // 3 second delay to simulate processing
  
  return NextResponse.json(analysis);
}

export async function GET(req: NextRequest) {
  const session = await auth();
  
  if (!session?.user?.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  
  if (!id || !mockAnalyses[id]) {
    return NextResponse.json({ error: "Analysis not found" }, { status: 404 });
  }
  
  return NextResponse.json(mockAnalyses[id]);
}
