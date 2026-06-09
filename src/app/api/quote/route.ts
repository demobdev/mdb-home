import { NextRequest, NextResponse } from 'next/server';
import { searchBscPair } from '@/lib/dexscreener';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const asset1 = searchParams.get('asset1');
  const asset2 = searchParams.get('asset2');
  const amount = parseFloat(searchParams.get('amount') || '1');

  if (!asset1 || !asset2) {
    return NextResponse.json({ error: 'Missing required params: asset1, asset2' }, { status: 400 });
  }

  const pair = await searchBscPair(asset1, asset2);

  if (!pair || pair.priceNative === null) {
    return NextResponse.json(
      { error: 'Live quote unavailable for this pair right now.', source: 'not_found' },
      { status: 404 }
    );
  }

  return NextResponse.json({
    price: pair.priceNative * amount,
    priceUsd: pair.priceUsd !== null ? pair.priceUsd * amount : null,
    actualPrice: pair.priceNative,
    priceChange24h: pair.priceChange24h,
    priceChange1h: pair.priceChange1h,
    priceChange6h: pair.priceChange6h,
    liquidityUsd: pair.liquidityUsd,
    volume24h: pair.volume24h,
    buys24h: pair.buys24h,
    sells24h: pair.sells24h,
    marketCap: pair.marketCap,
    fdv: pair.fdv,
    pairAddress: pair.pairAddress,
    dex: pair.dex,
    source: 'dexscreener',
  });
}
