import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";

// Mock user subscription data
const mockSubscriptions: Record<string, any> = {};

export async function GET(req: NextRequest) {
  const session = await auth();
  
  if (!session?.user?.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const userId = session.user.email;
  
  // Get or create mock subscription data
  if (!mockSubscriptions[userId]) {
    mockSubscriptions[userId] = {
      hasActiveSubscription: false,
      trialUsed: false,
      analysisCount: 0,
      plan: "free",
    };
  }

  return NextResponse.json(mockSubscriptions[userId]);
}

export async function POST(req: NextRequest) {
  const session = await auth();
  
  if (!session?.user?.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const userId = session.user.email;
  const data = await req.json();

  // Update mock subscription data
  mockSubscriptions[userId] = {
    ...mockSubscriptions[userId],
    ...data,
  };

  return NextResponse.json(mockSubscriptions[userId]);
}
