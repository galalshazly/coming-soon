import { NextRequest, NextResponse } from 'next/server';
import { readData, writeData } from '@/lib/db';
import { Order } from '@/lib/types';

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();
  const orders = readData('orders.json');
  const index = orders.findIndex((o: Order) => o.id === id);
  
  if (index === -1) {
    return NextResponse.json({ error: 'Order not found' }, { status: 404 });
  }
  
  orders[index] = { ...orders[index], ...body };
  writeData('orders.json', orders);
  
  return NextResponse.json(orders[index]);
}
