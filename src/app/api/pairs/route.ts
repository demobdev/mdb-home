import { NextResponse } from 'next/server';
import { fetchAllPairs, FALLBACK_PAIRS } from '@/lib/dexscreener';

export const revalidate = 30;

export async function GET() {
  try {
    const pairs = await fetchAllPairs();
    if (pairs.length === 0) throw new Error('No pairs returned');
    return NextResponse.json({ pairs, source: 'dexscreener' });
  } catch (err) {
    console.error('[/api/pairs] DexScreener fetch failed:', err);
    return NextResponse.json({ pairs: FALLBACK_PAIRS, source: 'fallback' });
  }
}
