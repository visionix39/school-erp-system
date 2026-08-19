const API_BASE =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.PROD ? '/api' : 'http://localhost:3001/api');
const TOKEN_KEY = 'schoolerp_token';

export function getStoredToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setStoredToken(token) {
  if (token) localStorage.setItem(TOKEN_KEY, token);
  else localStorage.removeItem(TOKEN_KEY);
}

async function request(path, options = {}) {
  const token = getStoredToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

export const api = {
  login: (body) =>
    request('/auth/login', { method: 'POST', body: JSON.stringify(body) }),
  signup: (body) =>
    request('/auth/signup', { method: 'POST', body: JSON.stringify(body) }),
  me: () => request('/auth/me'),
  logout: () => request('/auth/logout', { method: 'POST' }),

  getDashboard: () => request('/dashboard'),

  getApplications: (status) =>
    request(`/applications${status ? `?status=${status}` : ''}`),
  getApplication: (id) => request(`/applications/${id}`),
  createApplication: (body) =>
    request('/applications', { method: 'POST', body: JSON.stringify(body) }),
  approveApplication: (id) =>
    request(`/applications/${id}/approve`, { method: 'POST' }),
  rejectApplication: (id, reason) =>
    request(`/applications/${id}/reject`, {
      method: 'POST',
      body: JSON.stringify({ reason }),
    }),
  registerApplication: (id, body) =>
    request(`/applications/${id}/register`, {
      method: 'POST',
      body: JSON.stringify(body),
    }),

  getClasses: () => request('/classes'),
  getClass: (id) => request(`/classes/${id}`),
  createClass: (body) =>
    request('/classes', { method: 'POST', body: JSON.stringify(body) }),
  updateClass: (id, body) =>
    request(`/classes/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
  addSection: (id, body) =>
    request(`/classes/${id}/sections`, {
      method: 'POST',
      body: JSON.stringify(body),
    }),

  getSubjects: () => request('/subjects'),
  createSubject: (body) =>
    request('/subjects', { method: 'POST', body: JSON.stringify(body) }),
  getTeachers: () => request('/teachers'),
  getSessions: () => request('/sessions'),
  setCurrentSession: (id) =>
    request('/sessions', { method: 'PATCH', body: JSON.stringify({ id, isCurrent: true }) }),
  createSession: (body) =>
    request('/sessions', { method: 'POST', body: JSON.stringify(body) }),

  getStudents: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return request(`/students${qs ? `?${qs}` : ''}`);
  },
  getStudent: (id) => request(`/students/${id}`),
  updateStudent: (id, body) =>
    request(`/students/${id}`, { method: 'PUT', body: JSON.stringify(body) }),

  getPromotions: () => request('/promotions'),
  promoteStudents: (body) =>
    request('/promotions', { method: 'POST', body: JSON.stringify(body) }),
  getTransfers: () => request('/transfers'),
  transferStudent: (body) =>
    request('/transfers', { method: 'POST', body: JSON.stringify(body) }),
  withdrawStudent: (body) =>
    request('/withdrawals', { method: 'POST', body: JSON.stringify(body) }),
  getAlumni: () => request('/alumni'),
  moveToAlumni: (body) =>
    request('/alumni', { method: 'POST', body: JSON.stringify(body) }),

  getExams: () => request('/exams'),
  getExam: (id) => request(`/exams/${id}`),
  createExam: (body) =>
    request('/exams', { method: 'POST', body: JSON.stringify(body) }),
  updateExam: (id, body) =>
    request(`/exams/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
  addExamSchedule: (id, body) =>
    request(`/exams/${id}/schedules`, {
      method: 'POST',
      body: JSON.stringify(body),
    }),
  getExamMarks: (id) => request(`/exams/${id}/marks`),
  saveExamMarks: (id, body) =>
    request(`/exams/${id}/marks`, { method: 'POST', body: JSON.stringify(body) }),
  saveMarks: (id, body) =>
    request(`/exams/${id}/marks`, { method: 'POST', body: JSON.stringify(body) }),
  getExamRanks: (id) => request(`/exams/${id}/ranks`),
  getRanks: (id) => request(`/exams/${id}/ranks`),
  getReportCards: (id) => request(`/exams/${id}/report-cards`),
  publishExam: (id) => request(`/exams/${id}/publish`, { method: 'POST' }),
  saveExamRemark: (id, body) =>
    request(`/exams/${id}/remarks`, { method: 'POST', body: JSON.stringify(body) }),
  saveRemarks: (id, body) =>
    request(`/exams/${id}/remarks`, { method: 'POST', body: JSON.stringify(body) }),

  getQuestions: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return request(`/questions${qs ? `?${qs}` : ''}`);
  },
  createQuestion: (body) =>
    request('/questions', { method: 'POST', body: JSON.stringify(body) }),
  getQuizzes: () => request('/quizzes'),
  createQuiz: (body) =>
    request('/quizzes', { method: 'POST', body: JSON.stringify(body) }),
  updateQuiz: (id, body) =>
    request(`/quizzes/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
  attemptQuiz: (id, body) =>
    request(`/quizzes/${id}/attempt`, { method: 'POST', body: JSON.stringify(body) }),
  getAssignments: () => request('/assignments'),
  createAssignment: (body) =>
    request('/assignments', { method: 'POST', body: JSON.stringify(body) }),
  getAssignmentMarks: (id) => request(`/assignments/${id}/marks`),
  saveAssignmentMark: (id, body) =>
    request(`/assignments/${id}/marks`, {
      method: 'POST',
      body: JSON.stringify(body),
    }),
  saveAssignmentMarks: (id, body) =>
    request(`/assignments/${id}/marks`, {
      method: 'POST',
      body: JSON.stringify(body),
    }),

  getFeeStructures: () => request('/fee-structures'),
  createFeeStructure: (body) =>
    request('/fee-structures', { method: 'POST', body: JSON.stringify(body) }),
  getInvoices: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return request(`/invoices${qs ? `?${qs}` : ''}`);
  },
  createInvoice: (body) =>
    request('/invoices', { method: 'POST', body: JSON.stringify(body) }),
  payInvoice: (id, body) =>
    request(`/invoices/${id}/pay`, { method: 'POST', body: JSON.stringify(body) }),
  getInstallments: (id) => request(`/invoices/${id}/installments`),
  addInstallment: (id, body) =>
    request(`/invoices/${id}/installments`, {
      method: 'POST',
      body: JSON.stringify(body),
    }),
  remindInvoice: (id) =>
    request(`/invoices/${id}/remind`, { method: 'POST' }),
  getPayments: () => request('/payments'),
  getScholarships: () => request('/scholarships'),
  createScholarship: (body) =>
    request('/scholarships', { method: 'POST', body: JSON.stringify(body) }),
  getRefunds: () => request('/refunds'),
  createRefund: (body) =>
    request('/refunds', { method: 'POST', body: JSON.stringify(body) }),
  getExpenses: () => request('/expenses'),
  createExpense: (body) =>
    request('/expenses', { method: 'POST', body: JSON.stringify(body) }),
  getFinanceReport: () => request('/finance/reports'),
  getFinanceReports: () => request('/finance/reports'),
  getReminders: () => request('/reminders'),

  getStaff: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return request(`/staff${qs ? `?${qs}` : ''}`);
  },
  getStaffMember: (id) => request(`/staff/${id}`),
  createStaff: (body) =>
    request('/staff', { method: 'POST', body: JSON.stringify(body) }),
  updateStaff: (id, body) =>
    request(`/staff/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
  getStaffDocuments: (id) => request(`/staff/${id}/documents`),
  addStaffDocument: (id, body) =>
    request(`/staff/${id}/documents`, {
      method: 'POST',
      body: JSON.stringify(body),
    }),
  getStaffWorkload: (id) => request(`/staff/${id}/workload`),
  getDepartments: () => request('/departments'),
  createDepartment: (body) =>
    request('/departments', { method: 'POST', body: JSON.stringify(body) }),
  getDesignations: () => request('/designations'),
  createDesignation: (body) =>
    request('/designations', { method: 'POST', body: JSON.stringify(body) }),
  getStaffAttendance: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return request(`/staff-attendance${qs ? `?${qs}` : ''}`);
  },
  markStaffAttendance: (body) =>
    request('/staff-attendance', { method: 'POST', body: JSON.stringify(body) }),
  getLeaves: () => request('/leaves'),
  createLeave: (body) =>
    request('/leaves', { method: 'POST', body: JSON.stringify(body) }),
  approveLeave: (id) => request(`/leaves/${id}/approve`, { method: 'POST' }),
  rejectLeave: (id) => request(`/leaves/${id}/reject`, { method: 'POST' }),
  getPayroll: () => request('/payroll'),
  createPayroll: (body) =>
    request('/payroll', { method: 'POST', body: JSON.stringify(body) }),
  payPayroll: (id) => request(`/payroll/${id}/pay`, { method: 'POST' }),
  getPerformance: () => request('/performance'),
  createPerformance: (body) =>
    request('/performance', { method: 'POST', body: JSON.stringify(body) }),

  getBuses: () => request('/buses'),
  createBus: (body) =>
    request('/buses', { method: 'POST', body: JSON.stringify(body) }),
  updateBusGps: (id, body) =>
    request(`/buses/${id}/gps`, { method: 'PUT', body: JSON.stringify(body) }),
  getDrivers: () => request('/drivers'),
  createDriver: (body) =>
    request('/drivers', { method: 'POST', body: JSON.stringify(body) }),
  getRoutes: () => request('/routes'),
  getTransportRoutes: () => request('/routes'),
  createRoute: (body) =>
    request('/routes', { method: 'POST', body: JSON.stringify(body) }),
  createTransportRoute: (body) =>
    request('/routes', { method: 'POST', body: JSON.stringify(body) }),
  getRouteStops: (id) => request(`/routes/${id}/stops`),
  addStop: (id, body) =>
    request(`/routes/${id}/stops`, { method: 'POST', body: JSON.stringify(body) }),
  addRouteStop: (id, body) =>
    request(`/routes/${id}/stops`, { method: 'POST', body: JSON.stringify(body) }),
  getBusAllocations: () => request('/bus-allocations'),
  createBusAllocation: (body) =>
    request('/bus-allocations', { method: 'POST', body: JSON.stringify(body) }),
  getBusAttendance: () => request('/bus-attendance'),
  markBusAttendance: (body) =>
    request('/bus-attendance', { method: 'POST', body: JSON.stringify(body) }),
  getRouteNotifications: () => request('/route-notifications'),
  createRouteNotification: (body) =>
    request('/route-notifications', { method: 'POST', body: JSON.stringify(body) }),

  getHealth: () => request('/health'),
  getHealthProfiles: () => request('/health'),
  getHealthProfile: (studentId) => request(`/health?studentId=${studentId}`),
  updateHealth: (id, body) =>
    request(`/health/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
  updateHealthProfile: (id, body) =>
    request(`/health/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
  getVaccinations: () => request('/vaccinations'),
  createVaccination: (body) =>
    request('/vaccinations', { method: 'POST', body: JSON.stringify(body) }),
  getClinicVisits: () => request('/clinic-visits'),
  createClinicVisit: (body) =>
    request('/clinic-visits', { method: 'POST', body: JSON.stringify(body) }),
  getMedicalIncidents: () => request('/medical-incidents'),
  createMedicalIncident: (body) =>
    request('/medical-incidents', { method: 'POST', body: JSON.stringify(body) }),

  getAdminOverview: () => request('/admin/overview'),
  getCampuses: () => request('/campuses'),
  createCampus: (body) =>
    request('/campuses', { method: 'POST', body: JSON.stringify(body) }),
  getBuildings: () => request('/buildings'),
  createBuilding: (body) =>
    request('/buildings', { method: 'POST', body: JSON.stringify(body) }),
  getRooms: (params = {}) => {
    const qs = new URLSearchParams(
      Object.fromEntries(Object.entries(params).filter(([, v]) => v !== '' && v != null))
    ).toString();
    return request(`/rooms${qs ? `?${qs}` : ''}`);
  },
  createRoom: (body) =>
    request('/rooms', { method: 'POST', body: JSON.stringify(body) }),
  getCalendarEvents: () => request('/calendar-events'),
  createCalendarEvent: (body) =>
    request('/calendar-events', { method: 'POST', body: JSON.stringify(body) }),
  getHolidays: () => request('/holidays'),
  createHoliday: (body) =>
    request('/holidays', { method: 'POST', body: JSON.stringify(body) }),
};
