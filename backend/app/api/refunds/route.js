import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function GET() {
  return json(
    store.refunds.map((r) => {
      const student = store.students.find((s) => s.id === r.studentId);
      const payment = store.payments.find((p) => p.id === r.paymentId);
      return {
        ...r,
        studentName: student ? `${student.firstName} ${student.lastName}` : null,
        receiptNumber: payment?.receiptNumber || null,
      };
    })
  );
}

export async function POST(request) {
  const body = await request.json();
  if (!body.paymentId || !body.amount) {
    return json({ error: 'paymentId and amount are required' }, 400);
  }
  const payment = store.payments.find((p) => p.id === body.paymentId);
  if (!payment) return json({ error: 'Payment not found' }, 404);
  if (Number(body.amount) > payment.amount) {
    return json({ error: 'Refund cannot exceed payment amount' }, 400);
  }

  const id = `REF${String(store.counters.refund).padStart(3, '0')}`;
  store.counters.refund += 1;

  const refund = {
    id,
    paymentId: payment.id,
    studentId: payment.studentId,
    amount: Number(body.amount),
    reason: body.reason || '',
    status: 'completed',
    processedAt: new Date().toISOString(),
  };
  store.refunds.push(refund);

  const invoice = store.feeInvoices.find((i) => i.id === payment.invoiceId);
  if (invoice) {
    invoice.paidAmount = Math.max(0, invoice.paidAmount - refund.amount);
    if (invoice.paidAmount === 0) invoice.status = 'pending';
    else if (invoice.paidAmount < invoice.totalAmount) invoice.status = 'partial';
  }

  const student = store.students.find((s) => s.id === refund.studentId);
  return json(
    {
      ...refund,
      studentName: student ? `${student.firstName} ${student.lastName}` : null,
      receiptNumber: payment.receiptNumber,
    },
    201
  );
}
