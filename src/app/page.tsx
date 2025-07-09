"use client";
import { useEffect, useState } from 'react';
import BseIndexChart from '../components/BseIndexChart';

interface PriceData {
  date: string;
  close: number;
}

export default function Home() {
  const [symbol, setSymbol] = useState('INFY');
  const [range, setRange] = useState(30);
  const [data, setData] = useState<PriceData[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`/api/bse-index?symbol=${encodeURIComponent(symbol)}&range=${range}`);
        const json = await res.json();
        console.log('API response:', json);
        if (json.error) {
          setError(json.details || 'Failed to fetch data');
          setData([]);
        } else if (Array.isArray(json.prices)) {
          setData(json.prices.map((item: { date: string; close: number }) => ({ date: item.date, close: item.close })));
        } else {
          setError('No data available. Raw response: ' + JSON.stringify(json));
          setData([]);
        }
      } catch {
        setError('Failed to fetch data');
        setData([]);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [symbol, range]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-8 bg-gray-50 dark:bg-gray-900">
      <h1 className="text-2xl sm:text-3xl font-bold mb-6 text-center">Stock Price Chart</h1>
      <form
        className="flex flex-col sm:flex-row gap-4 mb-8 items-center justify-center"
        onSubmit={e => { e.preventDefault(); }}
      >
        <label className="flex flex-col text-sm font-medium">
          Index Symbol
          <select
            className="mt-1 px-2 py-1 rounded border border-gray-300 dark:bg-gray-800 dark:text-white"
            value={symbol}
            onChange={e => setSymbol(e.target.value)}
          >
            <option value="INFY">Infosys (INFY)</option>
            <option value="TCS.NS">TCS (TCS.NS)</option>
            <option value="RELIANCE.NS">Reliance Industries (RELIANCE.NS)</option>
            <option value="HDFCBANK.NS">HDFC Bank (HDFCBANK.NS)</option>
            <option value="ICICIBANK.NS">ICICI Bank (ICICIBANK.NS)</option>
            <option value="HINDUNILVR.NS">Hindustan Unilever (HINDUNILVR.NS)</option>
            <option value="ITC.NS">ITC (ITC.NS)</option>
            <option value="SBIN.NS">State Bank of India (SBIN.NS)</option>
            <option value="BHARTIARTL.NS">Bharti Airtel (BHARTIARTL.NS)</option>
            <option value="AXISBANK.NS">Axis Bank (AXISBANK.NS)</option>
            <option value="ASIANPAINT.NS">Asian Paints (ASIANPAINT.NS)</option>
            <option value="MARUTI.NS">Maruti Suzuki (MARUTI.NS)</option>
            <option value="SUNPHARMA.NS">Sun Pharmaceutical (SUNPHARMA.NS)</option>
            <option value="WIPRO.NS">Wipro (WIPRO.NS)</option>
            <option value="ULTRACEMCO.NS">UltraTech Cement (ULTRACEMCO.NS)</option>
            <option value="TATAMOTORS.NS">Tata Motors (TATAMOTORS.NS)</option>
            <option value="NESTLEIND.NS">Nestle India (NESTLEIND.NS)</option>
            <option value="POWERGRID.NS">Power Grid (POWERGRID.NS)</option>
            <option value="^BSESN">BSE SENSEX (^BSESN)</option>
            <option value="^NSEI">NIFTY 50 (^NSEI)</option>
            <option value="^NSEBANK">NIFTY BANK (^NSEBANK)</option>
            <option value="^CNXIT">NIFTY IT (^CNXIT)</option>
          </select>
        </label>
        <label className="flex flex-col text-sm font-medium">
          Days
          <input
            type="number"
            min={1}
            max={365}
            className="mt-1 px-2 py-1 rounded border border-gray-300 dark:bg-gray-800 dark:text-white w-24"
            value={range}
            onChange={e => setRange(Number(e.target.value))}
          />
        </label>
      </form>
      {error && <div className="text-red-600 dark:text-red-400 mb-4">{error}</div>}
      <div className="w-full max-w-3xl bg-white dark:bg-gray-800 rounded-lg shadow p-4">
        <BseIndexChart
          data={loading ? [] : data}
          symbol={symbol}
          title={`Last ${range} days: ${symbol}`}
        />
      </div>
    </div>
  );
}
