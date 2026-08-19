import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function GET() {
  const records = store.promotionRecords.map((r) => {
    const student = store.students.find((s) => s.id === r.studentId);
    const fromClass = store.classes.find((c) => c.id === r.fromClassId);
    const toClass = store.classes.find((c) => c.id === r.toClassId);
    return {
      ...r,
      studentName: student ? `${student.firstName} ${student.lastName}` : null,
      studentCode: student?.studentId || null,
      fromClassName: fromClass?.name || null,
      toClassName: toClass?.name || null,
    };
  });
  return json(records);
}

export async function POST(request) {
  const body = await request.json();
  const { studentIds, result, toClassId, toSectionId, remarks } = body;

  if (!studentIds?.length) return json({ error: 'studentIds required' }, 400);
  if (!['pass', 'fail'].includes(result)) {
    return json({ error: 'result must be pass or fail' }, 400);
  }

  const currentSession = store.academicSessions.find((s) => s.isCurrent);
  const created = [];

  for (const studentId of studentIds) {
    const student = store.students.find((s) => s.id === studentId);
    if (!student || student.status !== 'active') continue;

    const fromClassId = student.classId;
    const fromSectionId = student.sectionId;

    if (result === 'pass') {
      if (!toClassId || !toSectionId) {
        return json({ error: 'toClassId and toSectionId required for pass/promotion' }, 400);
      }

      const toClass = store.classes.find((c) => c.id === toClassId);
      const toSection = toClass?.sections.find((s) => s.id === toSectionId);
      if (!toSection) return json({ error: 'Target section not found' }, 400);

      if (store.getSectionStrength(toSectionId) >= toSection.capacity) {
        return json({ error: `Section ${toSection.name} is at full capacity` }, 400);
      }

      student.classId = toClassId;
      student.sectionId = toSectionId;
    }

    const record = {
      id: `PR${String(store.counters.promotion).padStart(3, '0')}`,
      studentId,
      fromClassId,
      toClassId: result === 'pass' ? toClassId : fromClassId,
      fromSectionId,
      toSectionId: result === 'pass' ? toSectionId : fromSectionId,
      result,
      sessionId: currentSession?.id || null,
      date: new Date().toISOString().slice(0, 10),
      remarks: remarks || (result === 'pass' ? 'Promoted' : 'Detained / failed'),
    };
    store.counters.promotion += 1;
    store.promotionRecords.push(record);
    created.push(record);
  }

  return json({ promoted: created.length, records: created }, 201);
}
