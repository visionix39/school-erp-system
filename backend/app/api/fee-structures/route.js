import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function GET(request) {
  const { searchParams } = new URL(request.url);
  const classId = searchParams.get('classId');
  let list = store.feeStructures.map((fs) => ({
    ...fs,
    className: store.classes.find((c) => c.id === fs.classId)?.name || null,
    sessionName: store.academicSessions.find((s) => s.id === fs.sessionId)?.name || null,
  }));
  if (classId) list = list.filter((f) => f.classId === classId);
  return json(list);
}

export async function POST(request) {
  const body = await request.json();
  if (!body.classId) return json({ error: 'classId is required' }, 400);

  const id = `FS${String(store.counters.feeStructure).padStart(3, '0')}`;
  store.counters.feeStructure += 1;

  const structure = {
    id,
    classId: body.classId,
    sessionId: body.sessionId || store.academicSessions.find((s) => s.isCurrent)?.id,
    monthlyFee: Number(body.monthlyFee) || 0,
    annualFee: Number(body.annualFee) || 0,
    admissionFee: Number(body.admissionFee) || 0,
    otherFees: body.otherFees || [],
    lateFeePerDay: Number(body.lateFeePerDay) || 50,
    lateFeeCap: Number(body.lateFeeCap) || 1500,
  };
  store.feeStructures.push(structure);
  return json(
    {
      ...structure,
      className: store.classes.find((c) => c.id === structure.classId)?.name || null,
      sessionName: store.academicSessions.find((s) => s.id === structure.sessionId)?.name || null,
    },
    201
  );
}
