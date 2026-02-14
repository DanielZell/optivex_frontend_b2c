"use client";

import { useState } from "react";
import { Upload, Plus, X } from "lucide-react";
import { SalesDataPoint } from "@/types";

interface AnalysisFormProps {
  onSubmit: (productName: string, salesData: SalesDataPoint[]) => void;
  disabled?: boolean;
  canStartAnalysis?: boolean;
}

export function AnalysisForm({ onSubmit, disabled, canStartAnalysis }: AnalysisFormProps) {
  const [productName, setProductName] = useState("");
  const [salesData, setSalesData] = useState<SalesDataPoint[]>([
    { price: 29.99, quantity: 100, date: "2024-01-01" },
    { price: 27.99, quantity: 120, date: "2024-01-15" },
    { price: 32.99, quantity: 85, date: "2024-02-01" },
  ]);

  const handleAddRow = () => {
    setSalesData([...salesData, { price: 0, quantity: 0, date: "" }]);
  };

  const handleRemoveRow = (index: number) => {
    setSalesData(salesData.filter((_, i) => i !== index));
  };

  const handleChange = (index: number, field: keyof SalesDataPoint, value: string | number) => {
    const newData = [...salesData];
    newData[index] = { ...newData[index], [field]: value };
    setSalesData(newData);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (productName && salesData.length > 0) {
      onSubmit(productName, salesData);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">
        Neue Preisanalyse
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="productName" className="block text-sm font-medium text-gray-700 mb-2">
            Produktname
          </label>
          <input
            id="productName"
            type="text"
            required
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="z.B. Premium Widget"
            disabled={disabled}
          />
        </div>

        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="block text-sm font-medium text-gray-700">
              Historische Verkaufsdaten
            </label>
            <button
              type="button"
              onClick={handleAddRow}
              className="inline-flex items-center px-2 py-1 text-sm text-indigo-600 hover:text-indigo-700"
              disabled={disabled}
            >
              <Plus className="h-4 w-4 mr-1" />
              Zeile hinzufügen
            </button>
          </div>

          <div className="space-y-2">
            {salesData.map((row, index) => (
              <div key={index} className="flex gap-2 items-center">
                <input
                  type="number"
                  step="0.01"
                  required
                  value={row.price || ""}
                  onChange={(e) => handleChange(index, "price", parseFloat(e.target.value))}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="Preis (€)"
                  disabled={disabled}
                />
                <input
                  type="number"
                  required
                  value={row.quantity || ""}
                  onChange={(e) => handleChange(index, "quantity", parseInt(e.target.value))}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="Verkaufte Menge"
                  disabled={disabled}
                />
                <input
                  type="date"
                  required
                  value={row.date}
                  onChange={(e) => handleChange(index, "date", e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  disabled={disabled}
                />
                {salesData.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveRow(index)}
                    className="p-2 text-red-600 hover:text-red-700"
                    disabled={disabled}
                  >
                    <X className="h-5 w-5" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {!canStartAnalysis && (
          <div className="rounded-md bg-yellow-50 p-4">
            <p className="text-sm text-yellow-800">
              Sie haben Ihr kostenloses Trial bereits genutzt. Upgrade auf Premium für unbegrenzte Analysen.
            </p>
          </div>
        )}

        <button
          type="submit"
          disabled={disabled || !canStartAnalysis}
          className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Upload className="h-5 w-5 mr-2" />
          {disabled ? "Analyse läuft..." : "Analyse starten"}
        </button>
      </form>
    </div>
  );
}
