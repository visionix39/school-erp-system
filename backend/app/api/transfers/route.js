import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function GET() {
  const records = store.transferRecords.map((r) => {
    const student = store.students.find((s) => s.id === r.studentId);
    let fromSectionName = null;
    let toSectionName = null;
    store.classes.forEach((c) => {
      const from = c.sections.find((s) => s.id === r.fromSectionId);
      const to = c.sections.find((s) => s.id === r.toSectionId);
      if (from) fromSectionName = `${c.name}-${from.name}`;
      if (to) toSectionName = `${c.name}-${to.name}`;
    });
    return {
      ...r,
      studentName: student ? `${student.firstName} ${student.lastName}` : null,
      studentCode: student?.studentId || null,
      fromSectionName,
      toSectionName,
    };
  });
  return json(records);
}

export async function POST(request) {
  const body = await request.json();
  const { studentId, toSectionId, reason } = body;

  const student = store.students.find((s) => s.id === studentId);
  if (!student || student.status !== 'active') {
    return json({ error: 'Active student not found' }, 404);
  }

  const classInfo = store.classes.find((c) => c.id === student.classId);
  const toSection = classInfo?.sections.find((s) => s.id === toSectionId);
  if (!toSection) {
    return json({ error: 'Target section must belong to the same class' }, 400);
  }

  if (toSectionId === student.sectionId) {
    return json({ error: 'Student is already in this section' }, 400);
  }

  if (store.getSectionStrength(toSectionId) >= toSection.capacity) {
    return json({ error: 'Target section is at full capacity' }, 400);
  }

  const record = {
    id: `TR${String(store.counters.transfer).padStart(3, '0')}`,
    studentId,
    fromSectionId: student.sectionId,
    toSectionId,
    date: new Date().toISOString().slice(0, 10),
    reason: reason || 'Section transfer',
  };
  store.counters.transfer += 1;
  store.transferRecords.push(record);
  student.sectionId = toSectionId;

  return json(record, 201);
}
