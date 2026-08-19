import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export async function POST(request, { params }) {
  const invoice = store.feeInvoices.find((i) => i.id === params.id);
  if (!invoice) return json({ error: 'Invoice not found' }, 404);

  const body = await request.json().catch(() => ({}));
  const outstanding = Math.max(0, invoice.totalAmount - invoice.paidAmount);
  const student = store.students.find((s) => s.id === invoice.studentId);

  const id = `REM${String(store.counters.reminder).padStart(3, '0')}`;
  store.counters.reminder += 1;

  const reminder = {
    id,
    studentId: invoice.studentId,
    invoiceId: invoice.id,
    channel: body.channel || 'email',
    message:
      body.message ||
      `Reminder: Fee invoice ${invoice.invoiceNumber} has an outstanding balance of PKR ${outstanding.toLocaleString()}. Due date: ${invoice.dueDate}.`,
    sentAt: new Date().toISOString(),
  };
  store.feeReminders.push(reminder);

  return json(
    {
      ...reminder,
      studentName: student ? `${student.firstName} ${student.lastName}` : null,
      invoiceNumber: invoice.invoiceNumber,
    },
    201
  );
}
