import { NextRequest, NextResponse } from 'next/server';
import axios from 'axios';
import { subDays, format } from 'date-fns';

const YAHOO_FINANCE_URL = 'https://query1.finance.yahoo.com/v8/finance/chart/';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const symbol = searchParams.get('symbol') || 'INFY';
  const range = parseInt(searchParams.get('range') || '30', 10);

  // Calculate period1 (start) and period2 (end) as UNIX timestamps
  const endDate = new Date();
  const startDate = subDays(endDate, range);
  const period1 = Math.floor(startDate.getTime() / 1000);
  const period2 = Math.floor(endDate.getTime() / 1000);

  try {
    const url = `${YAHOO_FINANCE_URL}${encodeURIComponent(symbol)}?period1=${period1}&period2=${period2}&interval=1d&events=history`;
    const { data } = await axios.get(url);
    const result = data.chart?.result?.[0];
    const timestamps = result?.timestamp;
    const closes = result?.indicators?.quote?.[0]?.close;

    if (!Array.isArray(timestamps) || !Array.isArray(closes)) {
      return NextResponse.json({ error: 'No data found for symbol or range', details: 'Yahoo Finance did not return expected data structure.' }, { status: 404 });
    }

    const prices = timestamps.map((ts: number, i: number): { date: string; close: number | null } => ({
      date: format(new Date(ts * 1000), 'yyyy-MM-dd'),
      close: closes[i],
    })).filter((item: { date: string; close: number | null }) => item.close !== null);

    return NextResponse.json({ symbol, prices });
  } catch (error: unknown) {
    let message = 'Unknown error';
    if (error && typeof error === 'object' && 'message' in error) {
      message = (error as { message: string }).message;
    }
    return NextResponse.json({ error: 'Failed to fetch data', details: message }, { status: 500 });
  }
} 