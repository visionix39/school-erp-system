import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function GET(_request, { params }) {
  const invoice = store.feeInvoices.find((i) => i.id === params.id);
  if (!invoice) return json({ error: 'Invoice not found' }, 404);
  return json(store.installments.filter((i) => i.invoiceId === params.id));
}

export async function POST(request, { params }) {
  const invoice = store.feeInvoices.find((i) => i.id === params.id);
  if (!invoice) return json({ error: 'Invoice not found' }, 404);
  const body = await request.json();
  if (!body.amount || !body.dueDate) {
    return json({ error: 'amount and dueDate are required' }, 400);
  }

  const existing = store.installments.filter((i) => i.invoiceId === params.id);
  const id = `INST${String(store.counters.installment).padStart(3, '0')}`;
  store.counters.installment += 1;

  const installment = {
    id,
    invoiceId: params.id,
    number: existing.length + 1,
    amount: Number(body.amount),
    dueDate: body.dueDate,
    status: 'pending',
    paidAt: null,
  };
  store.installments.push(installment);
  return json(installment, 201);
}
