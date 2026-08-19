import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  const email = String(body.email || '').trim().toLowerCase();
  const password = String(body.password || '');
  const role = String(body.role || '').trim().toLowerCase();

  if (!email || !password || !['admin', 'teacher'].includes(role)) {
    return json({ error: 'Email, password, and a valid role are required.' }, 400);
  }

  const user = store.users.find(
    (u) => u.email.toLowerCase() === email && u.role === role
  );

  if (!user || user.password !== password) {
    return json(
      {
        error:
          role === 'admin'
            ? 'Invalid admin credentials. Check your email and password.'
            : 'Invalid teacher credentials. Check your email and password.',
      },
      401
    );
  }

  const token = store.createSession(user.id);
  return json({ token, user: store.publicUser(user) });
}
