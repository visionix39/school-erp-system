import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function GET(request) {
  const { searchParams } = new URL(request.url);
  const role = searchParams.get('role');
  const departmentId = searchParams.get('departmentId');
  let list = store.teachers.map(store.enrichStaff);
  if (role) list = list.filter((s) => s.role === role);
  if (departmentId) list = list.filter((s) => s.departmentId === departmentId);
  return json(list);
}

export async function POST(request) {
  const body = await request.json();
  if (!body.name || !body.email) {
    return json({ error: 'name and email are required' }, 400);
  }
  const id = `T${String(store.counters.staff).padStart(3, '0')}`;
  const employeeId = `EMP-${String(store.counters.staff).padStart(3, '0')}`;
  store.counters.staff += 1;

  const staff = {
    id,
    employeeId,
    name: body.name,
    email: body.email,
    phone: body.phone || '',
    role: body.role || 'teacher',
    departmentId: body.departmentId || null,
    designationId: body.designationId || null,
    joinDate: body.joinDate || new Date().toISOString().slice(0, 10),
    status: body.status || 'active',
    gender: body.gender || '',
    address: body.address || '',
    basicSalary: Number(body.basicSalary) || 0,
    allowances: Number(body.allowances) || 0,
    contractType: body.contractType || 'permanent',
    contractStart: body.contractStart || body.joinDate || null,
    contractEnd: body.contractEnd || null,
    documents: [],
  };
  store.teachers.push(staff);
  return json(store.enrichStaff(staff), 201);
}
