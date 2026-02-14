import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { TrendingUp, BarChart3, Shield, Zap } from "lucide-react";
import Link from "next/link";

export default async function Home() {
  const session = await auth();
  
  if (session) {
    redirect("/dashboard");
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <nav className="flex justify-between items-center mb-16">
          <div className="flex items-center space-x-2">
            <TrendingUp className="h-8 w-8 text-indigo-600" />
            <span className="text-2xl font-bold text-gray-900">OptiVex</span>
          </div>
          <Link
            href="/auth/signin"
            className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Anmelden
          </Link>
        </nav>

        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6">
            Preisoptimierung für
            <span className="text-indigo-600"> Online-Händler</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Maximieren Sie Ihren Umsatz mit datenbasierten Preisempfehlungen. 
            Analysieren Sie historische Verkaufsdaten und erhalten Sie präzise Optimierungsvorschläge.
          </p>
          <Link
            href="/auth/signin"
            className="inline-flex items-center px-8 py-4 bg-indigo-600 text-white text-lg font-semibold rounded-lg hover:bg-indigo-700 transition-colors shadow-lg"
          >
            Kostenlos testen
            <TrendingUp className="ml-2 h-5 w-5" />
          </Link>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <div className="bg-white rounded-xl p-6 shadow-md">
            <div className="bg-indigo-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <BarChart3 className="h-6 w-6 text-indigo-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Umsatzprognosen
            </h3>
            <p className="text-gray-600">
              Visualisieren Sie die Umsatzentwicklung bei verschiedenen Preispunkten
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md">
            <div className="bg-indigo-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <TrendingUp className="h-6 w-6 text-indigo-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Optimaler Preis
            </h3>
            <p className="text-gray-600">
              Erhalten Sie präzise Empfehlungen für Ihren optimalen Verkaufspreis
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md">
            <div className="bg-indigo-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <Zap className="h-6 w-6 text-indigo-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Sofort-Analyse
            </h3>
            <p className="text-gray-600">
              Ergebnisse in Sekunden - keine lange Wartezeit
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md">
            <div className="bg-indigo-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <Shield className="h-6 w-6 text-indigo-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Sicher & Privat
            </h3>
            <p className="text-gray-600">
              Ihre Daten bleiben vertraulich und sicher geschützt
            </p>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Starten Sie noch heute
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Eine kostenlose Analyse inklusive - keine Kreditkarte erforderlich
          </p>
          <Link
            href="/auth/signin"
            className="inline-flex items-center px-8 py-4 bg-indigo-600 text-white text-lg font-semibold rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Jetzt loslegen
          </Link>
        </div>
      </div>
    </div>
  );
}
