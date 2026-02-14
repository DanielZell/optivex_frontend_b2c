"use client";

import { useEffect, useState } from "react";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { AnalysisForm } from "@/components/AnalysisForm";
import { AnalysisResults } from "@/components/AnalysisResults";
import { PaywallModal } from "@/components/PaywallModal";
import { UserSubscription, AnalysisResult } from "@/types";
import { LogOut, TrendingUp } from "lucide-react";

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [subscription, setSubscription] = useState<UserSubscription | null>(null);
  const [currentAnalysis, setCurrentAnalysis] = useState<AnalysisResult | null>(null);
  const [showPaywall, setShowPaywall] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/signin");
    } else if (status === "authenticated") {
      fetchSubscription();
    }
  }, [status, router]);

  const fetchSubscription = async () => {
    try {
      const res = await fetch("/api/mock/subscription");
      if (res.ok) {
        const data = await res.json();
        setSubscription(data);
      }
    } catch (error) {
      console.error("Error fetching subscription:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAnalysisStart = async (productName: string, salesData: any[]) => {
    if (!subscription?.hasActiveSubscription && subscription?.trialUsed) {
      setShowPaywall(true);
      return;
    }

    try {
      const res = await fetch("/api/mock/analysis", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productName, salesData }),
      });

      if (res.ok) {
        const analysis = await res.json();
        setCurrentAnalysis(analysis);

        if (!subscription?.trialUsed) {
          await fetch("/api/mock/subscription", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              trialUsed: true,
              analysisCount: 1,
            }),
          });
          await fetchSubscription();
        }

        pollAnalysisStatus(analysis.id);
      }
    } catch (error) {
      console.error("Error starting analysis:", error);
    }
  };

  const pollAnalysisStatus = async (analysisId: string) => {
    const pollInterval = setInterval(async () => {
      try {
        const res = await fetch(`/api/mock/analysis?id=${analysisId}`);
        if (res.ok) {
          const analysis = await res.json();
          setCurrentAnalysis(analysis);

          if (analysis.status === "completed" || analysis.status === "failed") {
            clearInterval(pollInterval);
          }
        }
      } catch (error) {
        console.error("Error polling analysis:", error);
        clearInterval(pollInterval);
      }
    }, 2000);
  };

  if (loading || status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Laden...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <TrendingUp className="h-8 w-8 text-indigo-600" />
            <h1 className="text-2xl font-bold text-gray-900">OptiVex</h1>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-sm text-gray-700">
              {subscription?.hasActiveSubscription ? (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                  Premium
                </span>
              ) : (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-800">
                  {subscription?.trialUsed ? "Trial genutzt" : "Trial verfügbar"}
                </span>
              )}
            </div>
            <span className="text-sm text-gray-700">{session?.user?.email}</span>
            <button
              onClick={() => signOut({ callbackUrl: "/auth/signin" })}
              className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Abmelden
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <AnalysisForm
              onSubmit={handleAnalysisStart}
              disabled={currentAnalysis?.status === "pending" || currentAnalysis?.status === "processing"}
              canStartAnalysis={subscription?.hasActiveSubscription || !subscription?.trialUsed}
            />
          </div>

          <div>
            {currentAnalysis ? (
              <AnalysisResults analysis={currentAnalysis} />
            ) : (
              <div className="bg-white rounded-lg shadow-sm p-8 text-center">
                <div className="text-gray-400 mb-4">
                  <TrendingUp className="h-16 w-16 mx-auto" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Keine Analyse vorhanden
                </h3>
                <p className="text-gray-600">
                  Laden Sie Verkaufsdaten hoch, um eine Preisanalyse zu starten.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>

      {showPaywall && (
        <PaywallModal
          onClose={() => setShowPaywall(false)}
          onUpgrade={async () => {
            const res = await fetch("/api/stripe/create-checkout-session", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ priceId: "price_example" }),
            });
            if (res.ok) {
              const { url } = await res.json();
              if (url) window.location.href = url;
            }
          }}
        />
      )}
    </div>
  );
}
