import { NextRequest, NextResponse } from 'next/server';
import { readData, writeData } from '@/lib/db';
import { Product } from '@/lib/types';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const products = readData('products.json');
  const product = products.find((p: Product) => p.id === id);
  
  if (!product) {
    return NextResponse.json({ error: 'Product not found' }, { status: 404 });
  }
  
  return NextResponse.json(product);
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();
  const products = readData('products.json');
  const index = products.findIndex((p: Product) => p.id === id);
  
  if (index === -1) {
    return NextResponse.json({ error: 'Product not found' }, { status: 404 });
  }
  
  products[index] = { ...products[index], ...body };
  writeData('products.json', products);
  
  return NextResponse.json(products[index]);
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const products = readData('products.json');
  const filteredProducts = products.filter((p: Product) => p.id !== id);
  
  if (products.length === filteredProducts.length) {
    return NextResponse.json({ error: 'Product not found' }, { status: 404 });
  }
  
  writeData('products.json', filteredProducts);
  
  return NextResponse.json({ message: 'Product deleted' });
}
