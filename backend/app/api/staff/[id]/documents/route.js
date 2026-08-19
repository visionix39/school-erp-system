import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function GET(_request, { params }) {
  const staff = store.teachers.find((t) => t.id === params.id);
  if (!staff) return json({ error: 'Staff not found' }, 404);
  return json(staff.documents || []);
}

export async function POST(request, { params }) {
  const staff = store.teachers.find((t) => t.id === params.id);
  if (!staff) return json({ error: 'Staff not found' }, 404);
  const body = await request.json();
  if (!body.name) return json({ error: 'name is required' }, 400);
  if (!staff.documents) staff.documents = [];
  const doc = {
    id: `SD${Date.now()}`,
    name: body.name,
    type: body.type || 'PDF',
    uploadedAt: new Date().toISOString().slice(0, 10),
  };
  staff.documents.push(doc);
  return json(doc, 201);
}
