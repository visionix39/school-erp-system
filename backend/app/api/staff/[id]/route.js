import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function GET(_request, { params }) {
  const staff = store.teachers.find((t) => t.id === params.id);
  if (!staff) return json({ error: 'Staff not found' }, 404);
  return json(store.enrichStaff(staff));
}

export async function PUT(request, { params }) {
  const staff = store.teachers.find((t) => t.id === params.id);
  if (!staff) return json({ error: 'Staff not found' }, 404);
  const body = await request.json();
  Object.assign(staff, {
    name: body.name ?? staff.name,
    email: body.email ?? staff.email,
    phone: body.phone ?? staff.phone,
    role: body.role ?? staff.role,
    departmentId: body.departmentId ?? staff.departmentId,
    designationId: body.designationId ?? staff.designationId,
    status: body.status ?? staff.status,
    gender: body.gender ?? staff.gender,
    address: body.address ?? staff.address,
    basicSalary: body.basicSalary !== undefined ? Number(body.basicSalary) : staff.basicSalary,
    allowances: body.allowances !== undefined ? Number(body.allowances) : staff.allowances,
    contractType: body.contractType ?? staff.contractType,
    contractStart: body.contractStart ?? staff.contractStart,
    contractEnd: body.contractEnd ?? staff.contractEnd,
  });
  return json(store.enrichStaff(staff));
}
