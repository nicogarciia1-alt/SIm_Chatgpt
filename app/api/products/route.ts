import { NextRequest, NextResponse } from 'next/server';
import { mockProducts } from '@/lib/data';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const q = (searchParams.get('q') || '').toLowerCase();
  const category = searchParams.get('category');
  const tag = searchParams.get('tag');

  const products = mockProducts.filter((product) => {
    const matchesSearch = q.length === 0 || [product.title, product.description, ...product.tags].join(' ').toLowerCase().includes(q);
    const matchesCategory = !category || product.category === category;
    const matchesTag = !tag || product.tags.includes(tag);
    return matchesSearch && matchesCategory && matchesTag;
  });

  return NextResponse.json({ products });
}
