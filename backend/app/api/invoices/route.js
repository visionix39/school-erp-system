import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

function applyDiscount(baseAmount, studentId) {
  const scholarship = store.scholarships.find(
    (s) => s.studentId === studentId && s.status === 'active'
  );
  if (!scholarship) return 0;
  if (scholarship.discountType === 'percent') {
    return Math.round((baseAmount * scholarship.value) / 100);
  }
  return Math.min(scholarship.value, baseAmount);
}

function computeLateFee(structure, dueDate) {
  if (!structure || !dueDate) return 0;
  const due = new Date(dueDate);
  const today = new Date();
  const daysLate = Math.floor((today - due) / (1000 * 60 * 60 * 24));
  if (daysLate <= 0) return 0;
  return Math.min(daysLate * structure.lateFeePerDay, structure.lateFeeCap);
}

export function GET(request) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get('status');
  const studentId = searchParams.get('studentId');
  let list = store.feeInvoices.map(store.enrichInvoice);
  if (status === 'outstanding') {
    list = list.filter((i) => i.outstanding > 0);
  } else if (status) {
    list = list.filter((i) => i.status === status);
  }
  if (studentId) list = list.filter((i) => i.studentId === studentId);
  return json(list);
}

export async function POST(request) {
  const body = await request.json();
  if (!body.studentId || !body.type) {
    return json({ error: 'studentId and type are required' }, 400);
  }

  const student = store.students.find((s) => s.id === body.studentId);
  if (!student) return json({ error: 'Student not found' }, 404);

  const structure = store.feeStructures.find(
    (f) => f.classId === student.classId && f.sessionId === (body.sessionId || student.academicSessionId)
  );

  let baseAmount = Number(body.baseAmount);
  if (!baseAmount && structure) {
    baseAmount =
      body.type === 'annual'
        ? structure.annualFee
        : body.type === 'admission'
          ? structure.admissionFee
          : structure.monthlyFee;
  }
  baseAmount = baseAmount || 0;

  const discount =
    body.discount !== undefined ? Number(body.discount) : applyDiscount(baseAmount, student.id);
  const dueDate = body.dueDate || new Date().toISOString().slice(0, 10);
  const lateFee =
    body.lateFee !== undefined
      ? Number(body.lateFee)
      : computeLateFee(structure, dueDate);
  const totalAmount = Math.max(0, baseAmount - discount + lateFee);

  const id = `INV${String(store.counters.invoice).padStart(3, '0')}`;
  const invoiceNumber = `INV-2025-${String(store.counters.invoice).padStart(3, '0')}`;
  store.counters.invoice += 1;

  const invoice = {
    id,
    invoiceNumber,
    studentId: student.id,
    classId: student.classId,
    sessionId: body.sessionId || student.academicSessionId,
    type: body.type,
    period: body.period || new Date().toISOString().slice(0, 7),
    baseAmount,
    discount,
    lateFee,
    totalAmount,
    paidAmount: 0,
    dueDate,
    status: lateFee > 0 ? 'overdue' : 'pending',
    createdAt: new Date().toISOString(),
  };
  store.feeInvoices.push(invoice);

  if (body.installments && Array.isArray(body.installments) && body.installments.length) {
    body.installments.forEach((inst, idx) => {
      const iid = `INST${String(store.counters.installment).padStart(3, '0')}`;
      store.counters.installment += 1;
      store.installments.push({
        id: iid,
        invoiceId: invoice.id,
        number: idx + 1,
        amount: Number(inst.amount),
        dueDate: inst.dueDate,
        status: 'pending',
        paidAt: null,
      });
    });
  }

  return json(store.enrichInvoice(invoice), 201);
}
