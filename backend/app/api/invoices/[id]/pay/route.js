import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export async function POST(request, { params }) {
  const invoice = store.feeInvoices.find((i) => i.id === params.id);
  if (!invoice) return json({ error: 'Invoice not found' }, 404);

  const body = await request.json();
  const outstanding = invoice.totalAmount - invoice.paidAmount;
  const amount = Number(body.amount);
  if (!amount || amount <= 0) return json({ error: 'Valid amount is required' }, 400);
  if (amount > outstanding) {
    return json({ error: `Amount exceeds outstanding balance of ${outstanding}` }, 400);
  }

  const id = `PAY${String(store.counters.payment).padStart(3, '0')}`;
  const receiptNumber = `RCP-2025-${String(store.counters.payment).padStart(3, '0')}`;
  store.counters.payment += 1;

  const payment = {
    id,
    receiptNumber,
    invoiceId: invoice.id,
    studentId: invoice.studentId,
    amount,
    method: body.method || 'online',
    status: 'completed',
    paidAt: new Date().toISOString(),
    note: body.note || '',
  };
  store.payments.push(payment);

  invoice.paidAmount += amount;
  if (invoice.paidAmount >= invoice.totalAmount) {
    invoice.status = 'paid';
    invoice.paidAmount = invoice.totalAmount;
  } else {
    invoice.status = 'partial';
  }

  if (body.installmentId) {
    const inst = store.installments.find((i) => i.id === body.installmentId);
    if (inst) {
      inst.status = 'paid';
      inst.paidAt = payment.paidAt;
    }
  }

  return json(
    {
      payment: store.enrichPayment(payment),
      invoice: store.enrichInvoice(invoice),
    },
    201
  );
}
