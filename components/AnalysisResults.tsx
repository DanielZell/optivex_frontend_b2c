"use client";

import { AnalysisResult } from "@/types";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { TrendingUp, Clock, CheckCircle, AlertCircle, Loader } from "lucide-react";

interface AnalysisResultsProps {
  analysis: AnalysisResult;
}

export function AnalysisResults({ analysis }: AnalysisResultsProps) {
  const getStatusIcon = () => {
    switch (analysis.status) {
      case "pending":
      case "processing":
        return <Loader className="h-5 w-5 text-blue-500 animate-spin" />;
      case "completed":
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case "failed":
        return <AlertCircle className="h-5 w-5 text-red-500" />;
    }
  };

  const getStatusText = () => {
    switch (analysis.status) {
      case "pending":
        return "Wartend...";
      case "processing":
        return "Wird verarbeitet...";
      case "completed":
        return "Abgeschlossen";
      case "failed":
        return "Fehlgeschlagen";
    }
  };

  return (
    <div className="space-y-6">
      {/* Status Card */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900">{analysis.productName}</h2>
          <div className="flex items-center space-x-2">
            {getStatusIcon()}
            <span className="text-sm font-medium text-gray-700">{getStatusText()}</span>
          </div>
        </div>
        
        <div className="flex items-center text-sm text-gray-600">
          <Clock className="h-4 w-4 mr-1" />
          <span>Gestartet: {new Date(analysis.createdAt).toLocaleString("de-DE")}</span>
        </div>
      </div>

      {/* Revenue Curve Chart */}
      {analysis.status === "completed" && analysis.revenueCurve && (
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Umsatzkurve nach Preis
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={analysis.revenueCurve}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="price" 
                label={{ value: "Preis (€)", position: "insideBottom", offset: -5 }}
              />
              <YAxis 
                label={{ value: "Umsatz (€)", angle: -90, position: "insideLeft" }}
              />
              <Tooltip 
                formatter={(value) => value ? `€${Number(value).toFixed(2)}` : '€0.00'}
                labelFormatter={(label) => `Preis: €${label}`}
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="revenue" 
                stroke="#4F46E5" 
                strokeWidth={2}
                name="Umsatz"
                dot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Recommendation Card */}
      {analysis.status === "completed" && analysis.recommendation && (
        <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-lg shadow-sm p-6 border-2 border-indigo-200">
          <div className="flex items-center mb-4">
            <TrendingUp className="h-6 w-6 text-indigo-600 mr-2" />
            <h3 className="text-lg font-semibold text-gray-900">
              Preisempfehlung
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="bg-white rounded-lg p-4">
              <p className="text-sm text-gray-600 mb-1">Empfohlener Preisbereich</p>
              <p className="text-2xl font-bold text-gray-900">
                €{analysis.recommendation.minPrice.toFixed(2)} - €{analysis.recommendation.maxPrice.toFixed(2)}
              </p>
            </div>
            <div className="bg-white rounded-lg p-4">
              <p className="text-sm text-gray-600 mb-1">Optimaler Preis</p>
              <p className="text-2xl font-bold text-indigo-600">
                €{analysis.recommendation.optimalPrice.toFixed(2)}
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between items-center py-2 border-b border-indigo-100">
              <span className="text-sm text-gray-700">Aktueller Umsatz</span>
              <span className="font-semibold text-gray-900">
                €{analysis.recommendation.currentRevenue.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-indigo-100">
              <span className="text-sm text-gray-700">Projizierter Umsatz</span>
              <span className="font-semibold text-gray-900">
                €{analysis.recommendation.projectedRevenue.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-sm text-gray-700">Erwarteter Umsatz-Uplift</span>
              <span className="font-bold text-green-600 text-lg">
                +{analysis.recommendation.expectedUplift.toFixed(1)}%
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Error Message */}
      {analysis.status === "failed" && analysis.error && (
        <div className="bg-red-50 rounded-lg p-6 border border-red-200">
          <div className="flex items-center mb-2">
            <AlertCircle className="h-5 w-5 text-red-600 mr-2" />
            <h3 className="text-lg font-semibold text-red-900">Fehler</h3>
          </div>
          <p className="text-sm text-red-700">{analysis.error}</p>
        </div>
      )}
    </div>
  );
}
