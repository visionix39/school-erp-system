import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function GET() {
  const activeStudents = store.students.filter((s) => s.status === 'active').length;
  const pendingApps = store.applications.filter((a) => a.status === 'pending').length;
  const alumni = store.students.filter((s) => s.status === 'alumni').length;
  const withdrawn = store.students.filter((s) => s.status === 'withdrawn').length;
  const finance = store.getFinancialSummary();
  const pendingLeaves = store.leaveRequests.filter((l) => l.status === 'pending').length;

  return json({
    stats: {
      activeStudents,
      pendingApplications: pendingApps,
      totalClasses: store.classes.length,
      totalSections: store.classes.reduce((n, c) => n + c.sections.length, 0),
      alumni,
      withdrawn,
      currentSession: store.academicSessions.find((s) => s.isCurrent)?.name || null,
      totalExams: store.exams.length,
      publishedResults: store.exams.filter((e) => e.status === 'published').length,
      outstandingFees: finance.outstandingFees,
      overdueInvoices: finance.overdueInvoices,
      staffCount: store.teachers.filter((t) => t.status === 'active').length,
      pendingLeaves,
      activeBuses: store.buses.filter((b) => b.status === 'active').length,
      clinicVisits: store.clinicVisits.length,
      campuses: store.campuses.length,
    },
    recentApplications: store.applications
      .map(store.enrichApplication)
      .sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt))
      .slice(0, 5),
    recentStudents: store.students
      .filter((s) => s.status === 'active')
      .map(store.enrichStudent)
      .slice(0, 5),
  });
}
