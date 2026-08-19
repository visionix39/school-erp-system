import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export async function POST(request, { params }) {
  const app = store.applications.find((a) => a.id === params.id);
  if (!app) return json({ error: 'Application not found' }, 404);
  if (app.status !== 'approved') {
    return json({ error: 'Only approved applications can be registered' }, 400);
  }

  const body = await request.json();
  const { sectionId, rollNumber } = body;

  if (!sectionId) return json({ error: 'sectionId is required' }, 400);

  const classInfo = store.classes.find((c) => c.id === app.appliedClassId);
  if (!classInfo) return json({ error: 'Applied class not found' }, 400);

  const section = classInfo.sections.find((s) => s.id === sectionId);
  if (!section) return json({ error: 'Section not found for applied class' }, 400);

  const strength = store.getSectionStrength(sectionId);
  if (strength >= section.capacity) {
    return json({ error: 'Section is at full capacity' }, 400);
  }

  const internalId = `STU${String(store.counters.student).padStart(3, '0')}`;
  const studentId = store.generateStudentId();
  const currentSession = store.academicSessions.find((s) => s.isCurrent);

  const student = {
    id: internalId,
    studentId,
    firstName: app.firstName,
    lastName: app.lastName,
    dateOfBirth: app.dateOfBirth,
    gender: app.gender,
    bloodGroup: body.bloodGroup || 'Unknown',
    email: app.email,
    phone: app.phone,
    address: app.address,
    classId: app.appliedClassId,
    sectionId,
    rollNumber: rollNumber || strength + 1,
    academicSessionId: currentSession?.id || 'AS2024',
    admissionDate: new Date().toISOString().slice(0, 10),
    status: 'active',
    photo: null,
    parentGuardian: { ...app.parentGuardian, address: app.address },
    emergencyContacts: [
      {
        name: app.parentGuardian?.name || '',
        relation: app.parentGuardian?.relation || 'Guardian',
        phone: app.parentGuardian?.phone || app.phone,
      },
    ],
    medical: body.medical || {
      allergies: 'None',
      conditions: 'None',
      medications: 'None',
      doctorName: '',
      doctorPhone: '',
    },
    documents: body.documents || [],
    previousSchoolRecords: app.previousSchool?.name
      ? [
          {
            schoolName: app.previousSchool.name,
            lastClass: app.previousSchool.lastClass,
            yearFrom: app.previousSchool.yearFrom,
            yearTo: app.previousSchool.yearTo,
            remarks: app.previousSchool.remarks,
          },
        ]
      : [],
  };

  store.students.push(student);
  app.status = 'registered';
  app.studentId = internalId;

  return json(
    {
      application: store.enrichApplication(app),
      student: store.enrichStudent(student),
    },
    201
  );
}
