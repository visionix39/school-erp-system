import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function GET() {
  return json([...store.expenses].sort((a, b) => new Date(b.date) - new Date(a.date)));
}

export async function POST(request) {
  const body = await request.json();
  if (!body.category || body.amount === undefined) {
    return json({ error: 'category and amount are required' }, 400);
  }
  const id = `EXP${String(store.counters.expense).padStart(3, '0')}`;
  store.counters.expense += 1;

  const expense = {
    id,
    category: body.category,
    amount: Number(body.amount),
    date: body.date || new Date().toISOString().slice(0, 10),
    description: body.description || '',
    paymentMethod: body.paymentMethod || 'cash',
  };
  store.expenses.push(expense);
  return json(expense, 201);
}
