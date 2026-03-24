import { NextRequest, NextResponse } from 'next/server';
import { PLATFORM_COMMISSION, mockProducts } from '@/lib/data';

export async function POST(request: NextRequest) {
  const { productId } = await request.json();
  const product = mockProducts.find((p) => p.id === productId);

  if (!product) return NextResponse.json({ error: 'Product not found' }, { status: 404 });

  const gross = product.price;
  const commission = Number((gross * PLATFORM_COMMISSION).toFixed(2));
  const payout = Number((gross - commission).toFixed(2));

  return NextResponse.json({
    success: true,
    mockPayment: 'approved',
    order: {
      id: `ord_${Date.now()}`,
      productId,
      gross,
      commission,
      payout,
      downloadUrl: `/api/download/${productId}?token=mock-secure-token`
    }
  });
}
