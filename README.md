# BSE Stock Chart App

A Next.js application that displays interactive charts for Indian stock market data using Yahoo Finance API.

## Features

- 📈 **Interactive Stock Charts**: View historical price data for popular Indian stocks and indices
- 🎯 **Popular BSE Symbols**: Pre-populated dropdown with major Indian stocks like INFY, TCS, Reliance, HDFC Bank, etc.
- ⏰ **Configurable Date Range**: Select from 1 to 365 days of historical data
- 📊 **Real-time Data**: Fetches live data from Yahoo Finance API
- 🎨 **Modern UI**: Clean, responsive design with dark mode support
- 📱 **Mobile Friendly**: Optimized for all device sizes

## Supported Symbols

### Major Stocks
- INFY (Infosys) - Default
- TCS.NS (TCS)
- RELIANCE.NS (Reliance Industries)
- HDFCBANK.NS (HDFC Bank)
- ICICIBANK.NS (ICICI Bank)
- HINDUNILVR.NS (Hindustan Unilever)
- ITC.NS (ITC)
- SBIN.NS (State Bank of India)
- BHARTIARTL.NS (Bharti Airtel)
- AXISBANK.NS (Axis Bank)
- ASIANPAINT.NS (Asian Paints)
- MARUTI.NS (Maruti Suzuki)
- SUNPHARMA.NS (Sun Pharmaceutical)
- WIPRO.NS (Wipro)
- ULTRACEMCO.NS (UltraTech Cement)
- TATAMOTORS.NS (Tata Motors)
- NESTLEIND.NS (Nestle India)
- POWERGRID.NS (Power Grid)

### Major Indices
- ^BSESN (BSE SENSEX)
- ^NSEI (NIFTY 50)
- ^NSEBANK (NIFTY BANK)
- ^CNXIT (NIFTY IT)

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Charts**: Chart.js with react-chartjs-2
- **Data Source**: Yahoo Finance API (unofficial)
- **HTTP Client**: Axios
- **Date Handling**: date-fns

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd bse_live
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## API Endpoints

### GET /api/bse-index

Fetches historical stock data from Yahoo Finance.

**Query Parameters:**
- `symbol` (optional): Stock symbol (default: INFY)
- `range` (optional): Number of days (default: 30)

**Example:**
```
GET /api/bse-index?symbol=TCS.NS&range=60
```

**Response:**
```json
{
  "symbol": "TCS.NS",
  "prices": [
    {
      "date": "2024-01-01",
      "close": 3850.25
    }
  ]
}
```

## Deployment

This app is ready for deployment on platforms like:
- Vercel
- Netlify
- Railway
- NeetoDeploy

### Environment Variables

No environment variables required - the app uses public APIs.

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   └── bse-index/
│   │       └── route.ts          # API endpoint
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Main page
└── components/
    └── BseIndexChart.tsx         # Chart component
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Disclaimer

This application uses Yahoo Finance's unofficial API. Data accuracy and availability are not guaranteed. For investment decisions, please consult with financial advisors and use official data sources.
