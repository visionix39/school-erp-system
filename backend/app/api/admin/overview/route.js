import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function GET() {
  return json({
    campuses: store.campuses.length,
    buildings: store.buildings.length,
    rooms: store.rooms.length,
    classrooms: store.rooms.filter((r) => r.type === 'classroom').length,
    departments: store.departments.length,
    sessions: store.academicSessions.length,
    classes: store.classes.length,
    sections: store.classes.reduce((n, c) => n + c.sections.length, 0),
    subjects: store.subjects.length,
    events: store.calendarEvents.length,
    holidays: store.holidays.length,
    currentSession: store.academicSessions.find((s) => s.isCurrent) || null,
  });
}
