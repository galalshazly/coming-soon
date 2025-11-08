import { NextRequest, NextResponse } from 'next/server';
import { readData, writeData } from '@/lib/db';
import { Order } from '@/lib/types';

export async function GET() {
  const orders = readData('orders.json');
  return NextResponse.json(orders);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const orders = readData('orders.json');
  
  const newOrder: Order = {
    id: Date.now().toString(),
    ...body,
    status: 'pending',
    createdAt: new Date().toISOString(),
  };
  
  orders.push(newOrder);
  writeData('orders.json', orders);
  
  return NextResponse.json(newOrder, { status: 201 });
}
