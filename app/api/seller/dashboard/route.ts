import { NextResponse } from 'next/server';
import { PLATFORM_COMMISSION, mockProducts } from '@/lib/data';

export async function GET() {
  const grossRevenue = mockProducts.reduce((sum, product) => sum + product.price, 0);
  const commissionTotal = Number((grossRevenue * PLATFORM_COMMISSION).toFixed(2));

  return NextResponse.json({
    stats: {
      products: mockProducts.length,
      grossRevenue,
      commissionTotal,
      netRevenue: Number((grossRevenue - commissionTotal).toFixed(2))
    },
    products: mockProducts
  });
}
