# OptiVex - Price Optimization SaaS Frontend

Web-Frontend eines Micro-SaaS-Tools, das Online-Händlern eine datenbasierte Preisoptimierungsanalyse ihrer Produkte ermöglicht und Trial- sowie Paywall-Logik integriert.

## Features

### 🔐 Authentifizierung
- NextAuth.js basiertes Login-System
- Demo-Modus: Beliebige E-Mail und Passwort verwenden
- Session-Management

### 📊 Preisanalyse
- **Daten-Upload**: Historische Verkaufsdaten (Preis, Menge, Datum) hochladen
- **Echtzeit-Verarbeitung**: Status-Polling während der Analyse läuft
- **Umsatzkurve**: Interaktive Visualisierung mit Recharts
- **Preisempfehlung**: Optimaler Preisbereich mit erwartetem Umsatz-Uplift

### 💰 Trial & Paywall
- **Kostenloser Trial**: Eine Analyse kostenlos verfügbar
- **Trial-Limitierung**: Nach der ersten Analyse wird der Trial als genutzt markiert
- **Stripe Paywall**: Modal mit Premium-Plan (€29/Monat)
- **Upgrade-Flow**: Integrierte Stripe Checkout Session

### 🎨 UI/UX
- Modernes Design mit Tailwind CSS
- Responsive Layout
- Deutsche Lokalisierung
- Loading States und Error Handling

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Authentication**: NextAuth.js v5 (beta)
- **Charts**: Recharts
- **Payment**: Stripe
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Copy environment file
cp .env.example .env.local

# Edit .env.local with your credentials
```

### Environment Variables

```env
# NextAuth Configuration
NEXTAUTH_SECRET=your-secret-key-here
NEXTAUTH_URL=http://localhost:3000

# Stripe Configuration
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_key_here
STRIPE_SECRET_KEY=sk_test_your_key_here
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret_here

# API Backend (for price optimization analysis)
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

### Development

```bash
# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Production Build

```bash
# Build for production
npm run build

# Start production server
npm start
```

## Project Structure

```
├── app/                          # Next.js App Router
│   ├── api/                      # API Routes
│   │   ├── auth/                 # NextAuth endpoints
│   │   ├── mock/                 # Mock API for development
│   │   └── stripe/               # Stripe checkout
│   ├── auth/                     # Authentication pages
│   ├── dashboard/                # Main dashboard
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Landing page
├── components/                   # React components
│   ├── AnalysisForm.tsx         # Data upload form
│   ├── AnalysisResults.tsx      # Results display with chart
│   └── PaywallModal.tsx         # Upgrade modal
├── lib/                         # Utility functions
├── types/                       # TypeScript types
├── auth.ts                      # NextAuth configuration
└── .env.example                 # Environment template
```

## Core Components

### AnalysisForm
- Product name input
- Dynamic sales data rows (price, quantity, date)
- Add/remove row functionality
- Trial status indicator

### AnalysisResults
- Status display (pending, processing, completed, failed)
- Revenue curve chart (Recharts LineChart)
- Price recommendation card
- Current vs projected revenue comparison
- Expected uplift percentage

### PaywallModal
- Premium plan pricing (€29/Monat)
- Feature list with checkmarks
- Stripe checkout integration
- Cancel/Upgrade actions

## API Endpoints

### Mock API (Development)

- `GET /api/mock/subscription` - Get user subscription status
- `POST /api/mock/subscription` - Update subscription
- `POST /api/mock/analysis` - Create new analysis
- `GET /api/mock/analysis?id={id}` - Get analysis status/results

### Stripe

- `POST /api/stripe/create-checkout-session` - Create Stripe checkout

### Authentication

- `/api/auth/[...nextauth]` - NextAuth.js handlers

## How It Works

1. **User Authentication**: User signs in with any email/password (demo mode)
2. **Dashboard Access**: Redirects to dashboard showing analysis form
3. **Data Upload**: User enters product name and historical sales data
4. **Analysis Start**: Click "Analyse starten" to submit data
5. **Status Polling**: Frontend polls every 2 seconds for updates
6. **Results Display**: Shows revenue curve and price recommendations
7. **Trial Tracking**: First analysis marks trial as used
8. **Paywall**: Subsequent attempts show upgrade modal
9. **Stripe Checkout**: "Jetzt upgraden" redirects to Stripe

## Mock Data Generation

The mock API generates realistic analysis results:

- **Revenue Curve**: 20 data points showing price vs revenue relationship
- **Optimal Price**: Calculated from maximum revenue point
- **Price Range**: ±10% around optimal price
- **Uplift**: Percentage increase from current to projected revenue

## Production Deployment

### Vercel (Recommended)

1. Connect GitHub repository
2. Configure environment variables
3. Deploy automatically on push

### Other Platforms

```bash
# Build production bundle
npm run build

# Start server
npm start
```

Set environment variables according to your platform's documentation.

## License

Private - All rights reserved
