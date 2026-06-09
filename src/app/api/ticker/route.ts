import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const response = await fetch('https://api.binance.com/api/v3/ticker/24hr', {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      },
      next: { revalidate: 60 }, // Cache for 60 seconds
    });
    
    if (!response.ok) {
      throw new Error('Failed to fetch from Binance');
    }

    const data = await response.json();
    
    // Filter for the specific symbols we want to reduce payload size
    const targetSymbols = ['BTCUSDT', 'ETHUSDT', 'SOLUSDT', 'BNBUSDT', 'ADAUSDT', 'XRPUSDT', 'DOTUSDT', 'LINKUSDT', 'MATICUSDT', 'PEPEUSDT', 'SHIBUSDT'];
    const filtered = data.filter((item: any) => targetSymbols.includes(item.symbol));

    return NextResponse.json(filtered);
  } catch (error) {
    console.error('Ticker Proxy Error:', error);
    return NextResponse.json({ error: 'Failed to fetch ticker data' }, { status: 502 });
  }
}
