"use client";

import { X, Check } from "lucide-react";

interface PaywallModalProps {
  onClose: () => void;
  onUpgrade: () => void;
}

export function PaywallModal({ onClose, onUpgrade }: PaywallModalProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
        <div className="p-6">
          <div className="flex justify-between items-start mb-4">
            <h2 className="text-2xl font-bold text-gray-900">
              Upgrade auf Premium
            </h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-500"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <p className="text-gray-600 mb-6">
            Sie haben Ihr kostenloses Trial bereits genutzt. Upgrade auf Premium für unbegrenzte Preisanalysen.
          </p>

          <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-lg p-6 mb-6">
            <div className="text-center mb-4">
              <p className="text-sm text-gray-600 mb-2">Premium Plan</p>
              <p className="text-4xl font-bold text-gray-900">
                €29<span className="text-lg font-normal text-gray-600">/Monat</span>
              </p>
            </div>

            <ul className="space-y-3">
              <li className="flex items-start">
                <Check className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-700">
                  Unbegrenzte Preisanalysen
                </span>
              </li>
              <li className="flex items-start">
                <Check className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-700">
                  Erweiterte Umsatzprognosen
                </span>
              </li>
              <li className="flex items-start">
                <Check className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-700">
                  Historische Datenanalyse
                </span>
              </li>
              <li className="flex items-start">
                <Check className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-700">
                  API-Zugang für Automatisierung
                </span>
              </li>
              <li className="flex items-start">
                <Check className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-700">
                  Priority Support
                </span>
              </li>
            </ul>
          </div>

          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Abbrechen
            </button>
            <button
              onClick={onUpgrade}
              className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Jetzt upgraden
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
