import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

const ADMIN_INVITE_CODE = 'CAMPUS-ADMIN';

export function OPTIONS() {
  return corsOptions();
}

export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  const name = String(body.name || '').trim();
  const email = String(body.email || '').trim().toLowerCase();
  const password = String(body.password || '');
  const phone = String(body.phone || '').trim();
  const role = String(body.role || '').trim().toLowerCase();

  if (!name || !email || !password || !['admin', 'teacher'].includes(role)) {
    return json({ error: 'Name, email, password, and a valid role are required.' }, 400);
  }

  if (password.length < 6) {
    return json({ error: 'Password must be at least 6 characters.' }, 400);
  }

  if (store.users.some((u) => u.email.toLowerCase() === email)) {
    return json({ error: 'An account with this email already exists.' }, 409);
  }

  if (role === 'admin') {
    const inviteCode = String(body.inviteCode || '').trim().toUpperCase();
    if (inviteCode !== ADMIN_INVITE_CODE) {
      return json(
        { error: 'A valid campus admin invite code is required to create an admin account.' },
        403
      );
    }
  }

  const id = `U${String(store.users.length + 1).padStart(3, '0')}`;
  const user = {
    id,
    name,
    email,
    password,
    role,
    phone: phone || null,
    createdAt: new Date().toISOString().slice(0, 10),
  };

  if (role === 'teacher') {
    user.departmentId = body.departmentId || null;
    user.subjectSpecialty = String(body.subjectSpecialty || '').trim() || null;
    const staffId = `T${String(store.teachers.length + 1).padStart(3, '0')}`;
    user.staffId = staffId;
    store.teachers.push({
      id: staffId,
      employeeId: `EMP-${String(store.teachers.length + 1).padStart(3, '0')}`,
      name,
      email,
      phone: phone || '',
      role: 'teacher',
      departmentId: body.departmentId || 'DEP01',
      designationId: 'DES01',
      joinDate: user.createdAt,
      status: 'active',
      gender: body.gender || '',
      address: '',
      basicSalary: 0,
      allowances: 0,
      contractType: 'contract',
      contractStart: user.createdAt,
      contractEnd: null,
      documents: [],
    });
  }

  store.users.push(user);
  const token = store.createSession(user.id);
  return json({ token, user: store.publicUser(user) }, 201);
}
