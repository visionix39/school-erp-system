import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function GET(request) {
  const { searchParams } = new URL(request.url);
  const month = searchParams.get('month');
  const staffId = searchParams.get('staffId');
  let list = store.payrollRecords.map((p) => ({
    ...p,
    staffName: store.teachers.find((t) => t.id === p.staffId)?.name || null,
    employeeId: store.teachers.find((t) => t.id === p.staffId)?.employeeId || null,
  }));
  if (month) list = list.filter((p) => p.month === month);
  if (staffId) list = list.filter((p) => p.staffId === staffId);
  return json(list);
}

export async function POST(request) {
  const body = await request.json();
  if (!body.staffId || !body.month) {
    return json({ error: 'staffId and month are required' }, 400);
  }
  const staff = store.teachers.find((t) => t.id === body.staffId);
  if (!staff) return json({ error: 'Staff not found' }, 404);

  const basicSalary = Number(body.basicSalary ?? staff.basicSalary) || 0;
  const allowances = Number(body.allowances ?? staff.allowances) || 0;
  const deductions = Number(body.deductions) || 0;
  const netSalary = basicSalary + allowances - deductions;

  const id = `PRY${String(store.counters.payroll).padStart(3, '0')}`;
  const slipNumber = `SLIP-2025-${String(store.counters.payroll).padStart(3, '0')}`;
  store.counters.payroll += 1;

  const record = {
    id,
    staffId: body.staffId,
    month: body.month,
    basicSalary,
    allowances,
    deductions,
    netSalary,
    status: 'draft',
    paidAt: null,
    slipNumber,
  };
  store.payrollRecords.push(record);
  return json(
    {
      ...record,
      staffName: staff.name,
      employeeId: staff.employeeId,
    },
    201
  );
}
