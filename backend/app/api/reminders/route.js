import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function GET() {
  return json(
    store.feeReminders.map((r) => {
      const student = store.students.find((s) => s.id === r.studentId);
      const invoice = store.feeInvoices.find((i) => i.id === r.invoiceId);
      return {
        ...r,
        studentName: student ? `${student.firstName} ${student.lastName}` : null,
        invoiceNumber: invoice?.invoiceNumber || null,
      };
    })
  );
}
