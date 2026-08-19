import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function GET(request) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get('status');

  let apps = store.applications.map(store.enrichApplication);
  if (status) {
    apps = apps.filter((a) => a.status === status);
  }
  apps.sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt));
  return json(apps);
}

export async function POST(request) {
  const body = await request.json();
  const id = `APP${String(store.counters.app).padStart(3, '0')}`;
  const application = {
    id,
    applicationNumber: store.generateApplicationNumber(),
    firstName: body.firstName,
    lastName: body.lastName,
    dateOfBirth: body.dateOfBirth,
    gender: body.gender,
    email: body.email || '',
    phone: body.phone || '',
    address: body.address || '',
    appliedClassId: body.appliedClassId,
    parentGuardian: body.parentGuardian || {
      name: '',
      relation: '',
      phone: '',
      email: '',
      occupation: '',
    },
    previousSchool: body.previousSchool || {
      name: '',
      lastClass: '',
      yearFrom: '',
      yearTo: '',
      remarks: '',
    },
    status: 'pending',
    submittedAt: new Date().toISOString(),
    reviewedAt: null,
    rejectionReason: null,
  };

  store.applications.push(application);
  return json(store.enrichApplication(application), 201);
}
