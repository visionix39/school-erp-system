// In-memory sample data store (no database)

const users = [
  {
    id: 'U001',
    name: 'Campus Admin',
    email: 'admin@school.edu',
    password: 'admin123',
    role: 'admin',
    phone: '+92-300-0000001',
    createdAt: '2024-01-01',
  },
  {
    id: 'U002',
    name: 'Ms. Sarah Khan',
    email: 'sarah.khan@school.edu',
    password: 'teacher123',
    role: 'teacher',
    phone: '+92-300-1110001',
    staffId: 'T001',
    departmentId: 'DEP01',
    createdAt: '2019-08-01',
  },
];

const sessions = {};

const teachers = [
  {
    id: 'T001',
    employeeId: 'EMP-001',
    name: 'Ms. Sarah Khan',
    email: 'sarah.khan@school.edu',
    phone: '+92-300-1110001',
    role: 'teacher',
    departmentId: 'DEP01',
    designationId: 'DES01',
    joinDate: '2019-08-01',
    status: 'active',
    gender: 'Female',
    address: '12 Gulshan, Karachi',
    basicSalary: 75000,
    allowances: 15000,
    contractType: 'permanent',
    contractStart: '2019-08-01',
    contractEnd: null,
    documents: [
      { id: 'SD001', name: 'CNIC Copy', type: 'PDF', uploadedAt: '2019-07-20' },
      { id: 'SD002', name: 'Degree Certificate', type: 'PDF', uploadedAt: '2019-07-20' },
      { id: 'SD003', name: 'Employment Contract', type: 'PDF', uploadedAt: '2019-08-01' },
    ],
  },
  {
    id: 'T002',
    employeeId: 'EMP-002',
    name: 'Mr. Ali Raza',
    email: 'ali.raza@school.edu',
    phone: '+92-300-1110002',
    role: 'teacher',
    departmentId: 'DEP02',
    designationId: 'DES01',
    joinDate: '2018-08-15',
    status: 'active',
    gender: 'Male',
    address: '45 DHA, Lahore',
    basicSalary: 80000,
    allowances: 18000,
    contractType: 'permanent',
    contractStart: '2018-08-15',
    contractEnd: null,
    documents: [
      { id: 'SD004', name: 'CNIC Copy', type: 'PDF', uploadedAt: '2018-08-01' },
      { id: 'SD005', name: 'Employment Contract', type: 'PDF', uploadedAt: '2018-08-15' },
    ],
  },
  {
    id: 'T003',
    employeeId: 'EMP-003',
    name: 'Ms. Fatima Ahmed',
    email: 'fatima.ahmed@school.edu',
    phone: '+92-300-1110003',
    role: 'teacher',
    departmentId: 'DEP03',
    designationId: 'DES02',
    joinDate: '2020-01-10',
    status: 'active',
    gender: 'Female',
    address: '88 F-10, Islamabad',
    basicSalary: 70000,
    allowances: 12000,
    contractType: 'permanent',
    contractStart: '2020-01-10',
    contractEnd: null,
    documents: [
      { id: 'SD006', name: 'CNIC Copy', type: 'PDF', uploadedAt: '2020-01-05' },
      { id: 'SD007', name: 'Employment Contract', type: 'PDF', uploadedAt: '2020-01-10' },
    ],
  },
  {
    id: 'T004',
    employeeId: 'EMP-004',
    name: 'Mr. Hassan Malik',
    email: 'hassan.malik@school.edu',
    phone: '+92-300-1110004',
    role: 'teacher',
    departmentId: 'DEP02',
    designationId: 'DES01',
    joinDate: '2021-03-01',
    status: 'active',
    gender: 'Male',
    address: '3 Model Town, Multan',
    basicSalary: 72000,
    allowances: 14000,
    contractType: 'contract',
    contractStart: '2021-03-01',
    contractEnd: '2026-02-28',
    documents: [
      { id: 'SD008', name: 'Employment Contract', type: 'PDF', uploadedAt: '2021-03-01' },
    ],
  },
  {
    id: 'T005',
    employeeId: 'EMP-005',
    name: 'Ms. Ayesha Noor',
    email: 'ayesha.noor@school.edu',
    phone: '+92-300-1110005',
    role: 'teacher',
    departmentId: 'DEP01',
    designationId: 'DES02',
    joinDate: '2017-08-01',
    status: 'active',
    gender: 'Female',
    address: '7 Bahria Town, Rawalpindi',
    basicSalary: 85000,
    allowances: 20000,
    contractType: 'permanent',
    contractStart: '2017-08-01',
    contractEnd: null,
    documents: [
      { id: 'SD009', name: 'CNIC Copy', type: 'PDF', uploadedAt: '2017-07-15' },
      { id: 'SD010', name: 'Employment Contract', type: 'PDF', uploadedAt: '2017-08-01' },
    ],
  },
  {
    id: 'T006',
    employeeId: 'EMP-006',
    name: 'Mr. Bilal Hussain',
    email: 'bilal.hussain@school.edu',
    phone: '+92-300-1110006',
    role: 'teacher',
    departmentId: 'DEP04',
    designationId: 'DES01',
    joinDate: '2022-08-15',
    status: 'active',
    gender: 'Male',
    address: '19 Johar Town, Lahore',
    basicSalary: 68000,
    allowances: 10000,
    contractType: 'contract',
    contractStart: '2022-08-15',
    contractEnd: '2025-08-14',
    documents: [
      { id: 'SD011', name: 'Employment Contract', type: 'PDF', uploadedAt: '2022-08-15' },
    ],
  },
  {
    id: 'T007',
    employeeId: 'EMP-007',
    name: 'Ms. Nadia Sheikh',
    email: 'nadia.sheikh@school.edu',
    phone: '+92-300-1110007',
    role: 'staff',
    departmentId: 'DEP05',
    designationId: 'DES03',
    joinDate: '2019-01-15',
    status: 'active',
    gender: 'Female',
    address: '21 Clifton, Karachi',
    basicSalary: 55000,
    allowances: 8000,
    contractType: 'permanent',
    contractStart: '2019-01-15',
    contractEnd: null,
    documents: [
      { id: 'SD012', name: 'Employment Contract', type: 'PDF', uploadedAt: '2019-01-15' },
    ],
  },
  {
    id: 'T008',
    employeeId: 'EMP-008',
    name: 'Mr. Imran Qureshi',
    email: 'imran.qureshi@school.edu',
    phone: '+92-300-1110008',
    role: 'staff',
    departmentId: 'DEP06',
    designationId: 'DES04',
    joinDate: '2020-06-01',
    status: 'active',
    gender: 'Male',
    address: '55 Canal View, Faisalabad',
    basicSalary: 45000,
    allowances: 5000,
    contractType: 'permanent',
    contractStart: '2020-06-01',
    contractEnd: null,
    documents: [
      { id: 'SD013', name: 'Employment Contract', type: 'PDF', uploadedAt: '2020-06-01' },
    ],
  },
  {
    id: 'T009',
    employeeId: 'EMP-009',
    name: 'Dr. Sana Malik',
    email: 'sana.malik@school.edu',
    phone: '+92-300-1110009',
    role: 'nurse',
    departmentId: 'DEP07',
    designationId: 'DES05',
    joinDate: '2021-09-01',
    status: 'active',
    gender: 'Female',
    address: '2 University Road, Peshawar',
    basicSalary: 60000,
    allowances: 10000,
    contractType: 'permanent',
    contractStart: '2021-09-01',
    contractEnd: null,
    documents: [
      { id: 'SD014', name: 'Nursing License', type: 'PDF', uploadedAt: '2021-08-20' },
      { id: 'SD015', name: 'Employment Contract', type: 'PDF', uploadedAt: '2021-09-01' },
    ],
  },
];

const departments = [
  { id: 'DEP01', name: 'Languages', code: 'LANG', headId: 'T005' },
  { id: 'DEP02', name: 'Mathematics', code: 'MATH', headId: 'T002' },
  { id: 'DEP03', name: 'Sciences', code: 'SCI', headId: 'T003' },
  { id: 'DEP04', name: 'Computer Science', code: 'CS', headId: 'T006' },
  { id: 'DEP05', name: 'Administration', code: 'ADMIN', headId: 'T007' },
  { id: 'DEP06', name: 'Facilities', code: 'FAC', headId: 'T008' },
  { id: 'DEP07', name: 'Health & Clinic', code: 'HEALTH', headId: 'T009' },
];

const designations = [
  { id: 'DES01', title: 'Senior Teacher', level: 3 },
  { id: 'DES02', title: 'Subject Teacher', level: 2 },
  { id: 'DES03', title: 'Office Administrator', level: 2 },
  { id: 'DES04', title: 'Facilities Supervisor', level: 2 },
  { id: 'DES05', title: 'School Nurse', level: 3 },
  { id: 'DES06', title: 'Principal', level: 5 },
  { id: 'DES07', title: 'Bus Driver', level: 1 },
  { id: 'DES08', title: 'Conductor', level: 1 },
];

const academicSessions = [
  { id: 'AS2024', name: '2024-2025', startDate: '2024-08-01', endDate: '2025-05-31', isCurrent: true },
  { id: 'AS2023', name: '2023-2024', startDate: '2023-08-01', endDate: '2024-05-31', isCurrent: false },
  { id: 'AS2025', name: '2025-2026', startDate: '2025-08-01', endDate: '2026-05-31', isCurrent: false },
];

const subjects = [
  { id: 'SUB01', name: 'English', code: 'ENG' },
  { id: 'SUB02', name: 'Mathematics', code: 'MATH' },
  { id: 'SUB03', name: 'Science', code: 'SCI' },
  { id: 'SUB04', name: 'Urdu', code: 'URD' },
  { id: 'SUB05', name: 'Islamiyat', code: 'ISL' },
  { id: 'SUB06', name: 'Social Studies', code: 'SST' },
  { id: 'SUB07', name: 'Computer Science', code: 'CS' },
  { id: 'SUB08', name: 'Physical Education', code: 'PE' },
];

const classes = [
  {
    id: 'CLS01',
    name: 'Class 1',
    level: 1,
    capacity: 60,
    sections: [
      { id: 'SEC01A', name: 'A', capacity: 30, classId: 'CLS01' },
      { id: 'SEC01B', name: 'B', capacity: 30, classId: 'CLS01' },
    ],
    subjectTeachers: [
      { subjectId: 'SUB01', teacherId: 'T001' },
      { subjectId: 'SUB02', teacherId: 'T002' },
      { subjectId: 'SUB03', teacherId: 'T003' },
      { subjectId: 'SUB04', teacherId: 'T005' },
    ],
  },
  {
    id: 'CLS02',
    name: 'Class 2',
    level: 2,
    capacity: 60,
    sections: [
      { id: 'SEC02A', name: 'A', capacity: 30, classId: 'CLS02' },
      { id: 'SEC02B', name: 'B', capacity: 30, classId: 'CLS02' },
    ],
    subjectTeachers: [
      { subjectId: 'SUB01', teacherId: 'T001' },
      { subjectId: 'SUB02', teacherId: 'T002' },
      { subjectId: 'SUB03', teacherId: 'T003' },
      { subjectId: 'SUB04', teacherId: 'T005' },
      { subjectId: 'SUB07', teacherId: 'T006' },
    ],
  },
  {
    id: 'CLS03',
    name: 'Class 3',
    level: 3,
    capacity: 60,
    sections: [
      { id: 'SEC03A', name: 'A', capacity: 30, classId: 'CLS03' },
      { id: 'SEC03B', name: 'B', capacity: 30, classId: 'CLS03' },
    ],
    subjectTeachers: [
      { subjectId: 'SUB01', teacherId: 'T001' },
      { subjectId: 'SUB02', teacherId: 'T004' },
      { subjectId: 'SUB03', teacherId: 'T003' },
      { subjectId: 'SUB06', teacherId: 'T005' },
      { subjectId: 'SUB07', teacherId: 'T006' },
    ],
  },
  {
    id: 'CLS04',
    name: 'Class 4',
    level: 4,
    capacity: 60,
    sections: [
      { id: 'SEC04A', name: 'A', capacity: 30, classId: 'CLS04' },
      { id: 'SEC04B', name: 'B', capacity: 30, classId: 'CLS04' },
    ],
    subjectTeachers: [
      { subjectId: 'SUB01', teacherId: 'T001' },
      { subjectId: 'SUB02', teacherId: 'T004' },
      { subjectId: 'SUB03', teacherId: 'T003' },
      { subjectId: 'SUB05', teacherId: 'T005' },
      { subjectId: 'SUB07', teacherId: 'T006' },
    ],
  },
  {
    id: 'CLS05',
    name: 'Class 5',
    level: 5,
    capacity: 60,
    sections: [
      { id: 'SEC05A', name: 'A', capacity: 30, classId: 'CLS05' },
      { id: 'SEC05B', name: 'B', capacity: 30, classId: 'CLS05' },
    ],
    subjectTeachers: [
      { subjectId: 'SUB01', teacherId: 'T001' },
      { subjectId: 'SUB02', teacherId: 'T002' },
      { subjectId: 'SUB03', teacherId: 'T004' },
      { subjectId: 'SUB05', teacherId: 'T005' },
      { subjectId: 'SUB06', teacherId: 'T003' },
      { subjectId: 'SUB07', teacherId: 'T006' },
      { subjectId: 'SUB08', teacherId: 'T004' },
    ],
  },
];

const applications = [
  {
    id: 'APP001',
    applicationNumber: 'ADM-2025-001',
    firstName: 'Ahmed',
    lastName: 'Siddiqui',
    dateOfBirth: '2018-03-15',
    gender: 'Male',
    email: 'parent.siddiqui@email.com',
    phone: '+92-300-1112233',
    address: '12 Gulshan Block, Karachi',
    appliedClassId: 'CLS01',
    parentGuardian: {
      name: 'Imran Siddiqui',
      relation: 'Father',
      phone: '+92-300-1112233',
      email: 'parent.siddiqui@email.com',
      occupation: 'Engineer',
    },
    previousSchool: {
      name: 'Little Stars Academy',
      lastClass: 'KG',
      yearFrom: '2022',
      yearTo: '2024',
      remarks: 'Good academic performance',
    },
    status: 'pending',
    submittedAt: '2025-07-10T09:00:00Z',
    reviewedAt: null,
    rejectionReason: null,
  },
  {
    id: 'APP002',
    applicationNumber: 'ADM-2025-002',
    firstName: 'Zara',
    lastName: 'Malik',
    dateOfBirth: '2017-08-22',
    gender: 'Female',
    email: 'zara.parent@email.com',
    phone: '+92-321-4455667',
    address: '45 DHA Phase 5, Lahore',
    appliedClassId: 'CLS02',
    parentGuardian: {
      name: 'Nadia Malik',
      relation: 'Mother',
      phone: '+92-321-4455667',
      email: 'zara.parent@email.com',
      occupation: 'Doctor',
    },
    previousSchool: {
      name: 'Beacon Kids School',
      lastClass: 'Class 1',
      yearFrom: '2023',
      yearTo: '2024',
      remarks: 'Excellent in arts',
    },
    status: 'approved',
    submittedAt: '2025-07-05T11:30:00Z',
    reviewedAt: '2025-07-08T14:00:00Z',
    rejectionReason: null,
  },
  {
    id: 'APP003',
    applicationNumber: 'ADM-2025-003',
    firstName: 'Hassan',
    lastName: 'Qureshi',
    dateOfBirth: '2016-11-05',
    gender: 'Male',
    email: 'qureshi.family@email.com',
    phone: '+92-333-7788990',
    address: '88 F-10, Islamabad',
    appliedClassId: 'CLS03',
    parentGuardian: {
      name: 'Omar Qureshi',
      relation: 'Father',
      phone: '+92-333-7788990',
      email: 'qureshi.family@email.com',
      occupation: 'Businessman',
    },
    previousSchool: {
      name: 'City Montessori',
      lastClass: 'Class 2',
      yearFrom: '2022',
      yearTo: '2024',
      remarks: 'Needs improvement in math',
    },
    status: 'rejected',
    submittedAt: '2025-06-20T08:15:00Z',
    reviewedAt: '2025-06-25T10:00:00Z',
    rejectionReason: 'Incomplete documents and age criteria not met for applied class',
  },
  {
    id: 'APP004',
    applicationNumber: 'ADM-2025-004',
    firstName: 'Amina',
    lastName: 'Farooq',
    dateOfBirth: '2015-01-18',
    gender: 'Female',
    email: 'farooq.amina@email.com',
    phone: '+92-301-9988776',
    address: '3 Model Town, Multan',
    appliedClassId: 'CLS04',
    parentGuardian: {
      name: 'Sana Farooq',
      relation: 'Mother',
      phone: '+92-301-9988776',
      email: 'farooq.amina@email.com',
      occupation: 'Teacher',
    },
    previousSchool: {
      name: 'Green Valley School',
      lastClass: 'Class 3',
      yearFrom: '2021',
      yearTo: '2024',
      remarks: 'Consistent performer',
    },
    status: 'registered',
    submittedAt: '2025-06-01T10:00:00Z',
    reviewedAt: '2025-06-05T12:00:00Z',
    rejectionReason: null,
    studentId: 'STU006',
  },
];

const students = [
  {
    id: 'STU001',
    studentId: 'SID-2024-001',
    firstName: 'Yusuf',
    lastName: 'Ahmed',
    dateOfBirth: '2018-05-12',
    gender: 'Male',
    bloodGroup: 'B+',
    email: 'yusuf.ahmed@student.school.edu',
    phone: '+92-300-1001001',
    address: '21 Clifton Block 2, Karachi',
    classId: 'CLS01',
    sectionId: 'SEC01A',
    rollNumber: 1,
    academicSessionId: 'AS2024',
    admissionDate: '2024-08-15',
    status: 'active',
    photo: null,
    parentGuardian: {
      name: 'Kamran Ahmed',
      relation: 'Father',
      phone: '+92-300-1001001',
      email: 'kamran.ahmed@email.com',
      occupation: 'Accountant',
      address: '21 Clifton Block 2, Karachi',
    },
    emergencyContacts: [
      { name: 'Kamran Ahmed', relation: 'Father', phone: '+92-300-1001001' },
      { name: 'Hina Ahmed', relation: 'Mother', phone: '+92-321-2002002' },
    ],
    medical: {
      allergies: 'Peanuts',
      conditions: 'None',
      medications: 'None',
      doctorName: 'Dr. Rizwan',
      doctorPhone: '+92-21-111222333',
    },
    documents: [
      { id: 'DOC001', name: 'Birth Certificate', type: 'PDF', uploadedAt: '2024-08-10' },
      { id: 'DOC002', name: 'Previous School Leaving Certificate', type: 'PDF', uploadedAt: '2024-08-10' },
      { id: 'DOC003', name: 'Passport Photo', type: 'JPG', uploadedAt: '2024-08-10' },
    ],
    previousSchoolRecords: [
      {
        schoolName: 'Sunshine Nursery',
        lastClass: 'KG',
        yearFrom: '2022',
        yearTo: '2024',
        remarks: 'Well-behaved and curious',
      },
    ],
  },
  {
    id: 'STU002',
    studentId: 'SID-2024-002',
    firstName: 'Maryam',
    lastName: 'Hassan',
    dateOfBirth: '2018-09-03',
    gender: 'Female',
    bloodGroup: 'O+',
    email: 'maryam.hassan@student.school.edu',
    phone: '+92-301-3003003',
    address: '7 Bahria Town, Rawalpindi',
    classId: 'CLS01',
    sectionId: 'SEC01A',
    rollNumber: 2,
    academicSessionId: 'AS2024',
    admissionDate: '2024-08-15',
    status: 'active',
    photo: null,
    parentGuardian: {
      name: 'Sara Hassan',
      relation: 'Mother',
      phone: '+92-301-3003003',
      email: 'sara.hassan@email.com',
      occupation: 'Lawyer',
      address: '7 Bahria Town, Rawalpindi',
    },
    emergencyContacts: [
      { name: 'Sara Hassan', relation: 'Mother', phone: '+92-301-3003003' },
      { name: 'Tariq Hassan', relation: 'Father', phone: '+92-333-4004004' },
    ],
    medical: {
      allergies: 'None',
      conditions: 'Asthma (mild)',
      medications: 'Inhaler as needed',
      doctorName: 'Dr. Mehreen',
      doctorPhone: '+92-51-444555666',
    },
    documents: [
      { id: 'DOC004', name: 'Birth Certificate', type: 'PDF', uploadedAt: '2024-08-12' },
      { id: 'DOC005', name: 'CNIC of Parent', type: 'PDF', uploadedAt: '2024-08-12' },
    ],
    previousSchoolRecords: [
      {
        schoolName: 'Tiny Tots Prep',
        lastClass: 'KG',
        yearFrom: '2023',
        yearTo: '2024',
        remarks: 'Creative and social',
      },
    ],
  },
  {
    id: 'STU003',
    studentId: 'SID-2024-003',
    firstName: 'Ibrahim',
    lastName: 'Sheikh',
    dateOfBirth: '2017-02-28',
    gender: 'Male',
    bloodGroup: 'A+',
    email: 'ibrahim.sheikh@student.school.edu',
    phone: '+92-302-5005005',
    address: '19 Johar Town, Lahore',
    classId: 'CLS02',
    sectionId: 'SEC02A',
    rollNumber: 5,
    academicSessionId: 'AS2024',
    admissionDate: '2023-08-20',
    status: 'active',
    photo: null,
    parentGuardian: {
      name: 'Faisal Sheikh',
      relation: 'Father',
      phone: '+92-302-5005005',
      email: 'faisal.sheikh@email.com',
      occupation: 'Architect',
      address: '19 Johar Town, Lahore',
    },
    emergencyContacts: [
      { name: 'Faisal Sheikh', relation: 'Father', phone: '+92-302-5005005' },
      { name: 'Lubna Sheikh', relation: 'Mother', phone: '+92-345-6006006' },
    ],
    medical: {
      allergies: 'Dust',
      conditions: 'None',
      medications: 'Antihistamine seasonal',
      doctorName: 'Dr. Asim',
      doctorPhone: '+92-42-777888999',
    },
    documents: [
      { id: 'DOC006', name: 'Birth Certificate', type: 'PDF', uploadedAt: '2023-08-15' },
      { id: 'DOC007', name: 'Transfer Certificate', type: 'PDF', uploadedAt: '2023-08-15' },
    ],
    previousSchoolRecords: [
      {
        schoolName: 'Lahore Grammar Prep',
        lastClass: 'Class 1',
        yearFrom: '2022',
        yearTo: '2023',
        remarks: 'Strong in mathematics',
      },
    ],
  },
  {
    id: 'STU004',
    studentId: 'SID-2024-004',
    firstName: 'Noor',
    lastName: 'Javed',
    dateOfBirth: '2016-07-14',
    gender: 'Female',
    bloodGroup: 'AB+',
    email: 'noor.javed@student.school.edu',
    phone: '+92-304-7007007',
    address: '55 Canal View, Faisalabad',
    classId: 'CLS03',
    sectionId: 'SEC03B',
    rollNumber: 8,
    academicSessionId: 'AS2024',
    admissionDate: '2022-08-18',
    status: 'active',
    photo: null,
    parentGuardian: {
      name: 'Javed Iqbal',
      relation: 'Father',
      phone: '+92-304-7007007',
      email: 'javed.iqbal@email.com',
      occupation: 'Banker',
      address: '55 Canal View, Faisalabad',
    },
    emergencyContacts: [
      { name: 'Javed Iqbal', relation: 'Father', phone: '+92-304-7007007' },
      { name: 'Rabia Javed', relation: 'Mother', phone: '+92-312-8008008' },
    ],
    medical: {
      allergies: 'None',
      conditions: 'None',
      medications: 'None',
      doctorName: 'Dr. Sohail',
      doctorPhone: '+92-41-123123123',
    },
    documents: [
      { id: 'DOC008', name: 'Birth Certificate', type: 'PDF', uploadedAt: '2022-08-10' },
      { id: 'DOC009', name: 'Medical Fitness Certificate', type: 'PDF', uploadedAt: '2022-08-10' },
    ],
    previousSchoolRecords: [
      {
        schoolName: 'Allied School',
        lastClass: 'Class 2',
        yearFrom: '2020',
        yearTo: '2022',
        remarks: 'Participated in debates',
      },
    ],
  },
  {
    id: 'STU005',
    studentId: 'SID-2023-015',
    firstName: 'Hamza',
    lastName: 'Rehman',
    dateOfBirth: '2014-12-01',
    gender: 'Male',
    bloodGroup: 'O-',
    email: 'hamza.rehman@student.school.edu',
    phone: '+92-305-9009009',
    address: '2 University Road, Peshawar',
    classId: 'CLS05',
    sectionId: 'SEC05A',
    rollNumber: 3,
    academicSessionId: 'AS2024',
    admissionDate: '2020-08-10',
    status: 'active',
    photo: null,
    parentGuardian: {
      name: 'Abdul Rehman',
      relation: 'Father',
      phone: '+92-305-9009009',
      email: 'abdul.rehman@email.com',
      occupation: 'Professor',
      address: '2 University Road, Peshawar',
    },
    emergencyContacts: [
      { name: 'Abdul Rehman', relation: 'Father', phone: '+92-305-9009009' },
      { name: 'Saima Rehman', relation: 'Mother', phone: '+92-333-1010101' },
    ],
    medical: {
      allergies: 'Seafood',
      conditions: 'None',
      medications: 'None',
      doctorName: 'Dr. Khalid',
      doctorPhone: '+92-91-555666777',
    },
    documents: [
      { id: 'DOC010', name: 'Birth Certificate', type: 'PDF', uploadedAt: '2020-08-01' },
      { id: 'DOC011', name: 'Previous School Records', type: 'PDF', uploadedAt: '2020-08-01' },
    ],
    previousSchoolRecords: [
      {
        schoolName: 'Peshawar Model School',
        lastClass: 'Class 1',
        yearFrom: '2018',
        yearTo: '2020',
        remarks: 'Outstanding academic record',
      },
    ],
  },
  {
    id: 'STU006',
    studentId: 'SID-2025-006',
    firstName: 'Amina',
    lastName: 'Farooq',
    dateOfBirth: '2015-01-18',
    gender: 'Female',
    bloodGroup: 'A-',
    email: 'amina.farooq@student.school.edu',
    phone: '+92-301-9988776',
    address: '3 Model Town, Multan',
    classId: 'CLS04',
    sectionId: 'SEC04A',
    rollNumber: 12,
    academicSessionId: 'AS2024',
    admissionDate: '2025-06-10',
    status: 'active',
    photo: null,
    parentGuardian: {
      name: 'Sana Farooq',
      relation: 'Mother',
      phone: '+92-301-9988776',
      email: 'farooq.amina@email.com',
      occupation: 'Teacher',
      address: '3 Model Town, Multan',
    },
    emergencyContacts: [
      { name: 'Sana Farooq', relation: 'Mother', phone: '+92-301-9988776' },
      { name: 'Usman Farooq', relation: 'Uncle', phone: '+92-300-1122334' },
    ],
    medical: {
      allergies: 'None',
      conditions: 'None',
      medications: 'None',
      doctorName: 'Dr. Nida',
      doctorPhone: '+92-61-222333444',
    },
    documents: [
      { id: 'DOC012', name: 'Birth Certificate', type: 'PDF', uploadedAt: '2025-06-05' },
      { id: 'DOC013', name: 'School Leaving Certificate', type: 'PDF', uploadedAt: '2025-06-05' },
    ],
    previousSchoolRecords: [
      {
        schoolName: 'Green Valley School',
        lastClass: 'Class 3',
        yearFrom: '2021',
        yearTo: '2024',
        remarks: 'Consistent performer',
      },
    ],
  },
  {
    id: 'STU007',
    studentId: 'SID-2019-042',
    firstName: 'Sana',
    lastName: 'Akhtar',
    dateOfBirth: '2010-04-20',
    gender: 'Female',
    bloodGroup: 'B-',
    email: 'sana.akhtar@alumni.school.edu',
    phone: '+92-310-1212121',
    address: '90 Satellite Town, Quetta',
    classId: 'CLS05',
    sectionId: 'SEC05B',
    rollNumber: 1,
    academicSessionId: 'AS2023',
    admissionDate: '2015-08-12',
    status: 'alumni',
    graduationYear: '2024',
    photo: null,
    parentGuardian: {
      name: 'Akhtar Hussain',
      relation: 'Father',
      phone: '+92-310-1212121',
      email: 'akhtar.hussain@email.com',
      occupation: 'Civil Servant',
      address: '90 Satellite Town, Quetta',
    },
    emergencyContacts: [
      { name: 'Akhtar Hussain', relation: 'Father', phone: '+92-310-1212121' },
    ],
    medical: {
      allergies: 'None',
      conditions: 'None',
      medications: 'None',
      doctorName: 'N/A',
      doctorPhone: 'N/A',
    },
    documents: [
      { id: 'DOC014', name: 'Graduation Certificate', type: 'PDF', uploadedAt: '2024-06-01' },
    ],
    previousSchoolRecords: [],
  },
  {
    id: 'STU008',
    studentId: 'SID-2022-028',
    firstName: 'Usman',
    lastName: 'Ali',
    dateOfBirth: '2015-10-08',
    gender: 'Male',
    bloodGroup: 'A+',
    email: 'usman.ali@student.school.edu',
    phone: '+92-311-1313131',
    address: '14 Gulberg, Lahore',
    classId: 'CLS04',
    sectionId: 'SEC04B',
    rollNumber: 7,
    academicSessionId: 'AS2024',
    admissionDate: '2022-08-15',
    status: 'withdrawn',
    withdrawalDate: '2025-01-15',
    withdrawalReason: 'Family relocated abroad',
    photo: null,
    parentGuardian: {
      name: 'Ali Raza',
      relation: 'Father',
      phone: '+92-311-1313131',
      email: 'ali.raza.parent@email.com',
      occupation: 'Consultant',
      address: '14 Gulberg, Lahore',
    },
    emergencyContacts: [
      { name: 'Ali Raza', relation: 'Father', phone: '+92-311-1313131' },
    ],
    medical: {
      allergies: 'None',
      conditions: 'None',
      medications: 'None',
      doctorName: 'N/A',
      doctorPhone: 'N/A',
    },
    documents: [
      { id: 'DOC015', name: 'Withdrawal Certificate', type: 'PDF', uploadedAt: '2025-01-15' },
    ],
    previousSchoolRecords: [],
  },
];

const promotionRecords = [
  {
    id: 'PR001',
    studentId: 'STU003',
    fromClassId: 'CLS01',
    toClassId: 'CLS02',
    fromSectionId: 'SEC01A',
    toSectionId: 'SEC02A',
    result: 'pass',
    sessionId: 'AS2023',
    date: '2024-06-15',
    remarks: 'Promoted with distinction',
  },
  {
    id: 'PR002',
    studentId: 'STU004',
    fromClassId: 'CLS02',
    toClassId: 'CLS03',
    fromSectionId: 'SEC02B',
    toSectionId: 'SEC03B',
    result: 'pass',
    sessionId: 'AS2023',
    date: '2024-06-15',
    remarks: 'Promoted',
  },
];

const transferRecords = [
  {
    id: 'TR001',
    studentId: 'STU004',
    fromSectionId: 'SEC03A',
    toSectionId: 'SEC03B',
    date: '2024-09-01',
    reason: 'Balancing section strength',
  },
];

const gradeScale = [
  { min: 90, grade: 'A+', gpa: 4.0 },
  { min: 80, grade: 'A', gpa: 3.7 },
  { min: 70, grade: 'B', gpa: 3.0 },
  { min: 60, grade: 'C', gpa: 2.0 },
  { min: 50, grade: 'D', gpa: 1.0 },
  { min: 0, grade: 'F', gpa: 0.0 },
];

const exams = [
  {
    id: 'EX001',
    name: 'Midterm Examination 2024-25',
    type: 'midterm',
    sessionId: 'AS2024',
    classId: 'CLS01',
    status: 'published',
    startDate: '2024-12-01',
    endDate: '2024-12-10',
    publishedAt: '2024-12-20T10:00:00Z',
  },
  {
    id: 'EX002',
    name: 'Final Examination 2024-25',
    type: 'final',
    sessionId: 'AS2024',
    classId: 'CLS01',
    status: 'scheduled',
    startDate: '2025-05-05',
    endDate: '2025-05-15',
    publishedAt: null,
  },
  {
    id: 'EX003',
    name: 'Midterm Examination 2024-25',
    type: 'midterm',
    sessionId: 'AS2024',
    classId: 'CLS02',
    status: 'completed',
    startDate: '2024-12-01',
    endDate: '2024-12-10',
    publishedAt: null,
  },
];

const examSchedules = [
  { id: 'ES001', examId: 'EX001', subjectId: 'SUB01', date: '2024-12-02', startTime: '09:00', endTime: '11:00', maxMarks: 100, venue: 'Hall A' },
  { id: 'ES002', examId: 'EX001', subjectId: 'SUB02', date: '2024-12-04', startTime: '09:00', endTime: '11:00', maxMarks: 100, venue: 'Hall A' },
  { id: 'ES003', examId: 'EX001', subjectId: 'SUB03', date: '2024-12-06', startTime: '09:00', endTime: '11:00', maxMarks: 100, venue: 'Lab 1' },
  { id: 'ES004', examId: 'EX001', subjectId: 'SUB04', date: '2024-12-08', startTime: '09:00', endTime: '11:00', maxMarks: 100, venue: 'Hall B' },
  { id: 'ES005', examId: 'EX002', subjectId: 'SUB01', date: '2025-05-06', startTime: '09:00', endTime: '12:00', maxMarks: 100, venue: 'Hall A' },
  { id: 'ES006', examId: 'EX002', subjectId: 'SUB02', date: '2025-05-08', startTime: '09:00', endTime: '12:00', maxMarks: 100, venue: 'Hall A' },
  { id: 'ES007', examId: 'EX003', subjectId: 'SUB01', date: '2024-12-03', startTime: '09:00', endTime: '11:00', maxMarks: 100, venue: 'Hall B' },
  { id: 'ES008', examId: 'EX003', subjectId: 'SUB02', date: '2024-12-05', startTime: '09:00', endTime: '11:00', maxMarks: 100, venue: 'Hall B' },
];

const marks = [
  { id: 'MK001', examId: 'EX001', studentId: 'STU001', subjectId: 'SUB01', obtainedMarks: 88, maxMarks: 100, teacherRemarks: 'Excellent comprehension' },
  { id: 'MK002', examId: 'EX001', studentId: 'STU001', subjectId: 'SUB02', obtainedMarks: 92, maxMarks: 100, teacherRemarks: 'Outstanding problem solving' },
  { id: 'MK003', examId: 'EX001', studentId: 'STU001', subjectId: 'SUB03', obtainedMarks: 78, maxMarks: 100, teacherRemarks: 'Good effort' },
  { id: 'MK004', examId: 'EX001', studentId: 'STU001', subjectId: 'SUB04', obtainedMarks: 85, maxMarks: 100, teacherRemarks: 'Strong writing skills' },
  { id: 'MK005', examId: 'EX001', studentId: 'STU002', subjectId: 'SUB01', obtainedMarks: 95, maxMarks: 100, teacherRemarks: 'Top of class' },
  { id: 'MK006', examId: 'EX001', studentId: 'STU002', subjectId: 'SUB02', obtainedMarks: 80, maxMarks: 100, teacherRemarks: 'Solid performance' },
  { id: 'MK007', examId: 'EX001', studentId: 'STU002', subjectId: 'SUB03', obtainedMarks: 90, maxMarks: 100, teacherRemarks: 'Curious and thorough' },
  { id: 'MK008', examId: 'EX001', studentId: 'STU002', subjectId: 'SUB04', obtainedMarks: 87, maxMarks: 100, teacherRemarks: 'Very good' },
  { id: 'MK009', examId: 'EX003', studentId: 'STU003', subjectId: 'SUB01', obtainedMarks: 75, maxMarks: 100, teacherRemarks: 'Improving steadily' },
  { id: 'MK010', examId: 'EX003', studentId: 'STU003', subjectId: 'SUB02', obtainedMarks: 91, maxMarks: 100, teacherRemarks: 'Excellent' },
];

const teacherRemarks = [
  { id: 'RM001', examId: 'EX001', studentId: 'STU001', remarks: 'Yusuf is a diligent student with strong mathematical ability. Encourage more participation in class discussions.', teacherId: 'T001' },
  { id: 'RM002', examId: 'EX001', studentId: 'STU002', remarks: 'Maryam consistently performs at a high level. An asset to the class.', teacherId: 'T001' },
];

const questions = [
  {
    id: 'Q001',
    subjectId: 'SUB02',
    type: 'mcq',
    question: 'What is 7 × 8?',
    options: ['54', '56', '63', '72'],
    correctAnswer: 1,
    difficulty: 'easy',
    marks: 1,
  },
  {
    id: 'Q002',
    subjectId: 'SUB02',
    type: 'mcq',
    question: 'What is the square root of 81?',
    options: ['7', '8', '9', '10'],
    correctAnswer: 2,
    difficulty: 'easy',
    marks: 1,
  },
  {
    id: 'Q003',
    subjectId: 'SUB01',
    type: 'mcq',
    question: 'Which word is a synonym of "happy"?',
    options: ['Sad', 'Joyful', 'Angry', 'Tired'],
    correctAnswer: 1,
    difficulty: 'easy',
    marks: 1,
  },
  {
    id: 'Q004',
    subjectId: 'SUB03',
    type: 'mcq',
    question: 'Water boils at what temperature (°C) at sea level?',
    options: ['90', '95', '100', '110'],
    correctAnswer: 2,
    difficulty: 'medium',
    marks: 2,
  },
  {
    id: 'Q005',
    subjectId: 'SUB07',
    type: 'mcq',
    question: 'Which of these is an input device?',
    options: ['Monitor', 'Printer', 'Keyboard', 'Speaker'],
    correctAnswer: 2,
    difficulty: 'easy',
    marks: 1,
  },
];

const onlineQuizzes = [
  {
    id: 'QZ001',
    title: 'Math Quick Quiz — Multiplication',
    subjectId: 'SUB02',
    classId: 'CLS01',
    durationMinutes: 15,
    questionIds: ['Q001', 'Q002'],
    status: 'published',
    startAt: '2025-03-01T08:00:00Z',
    endAt: '2025-06-30T23:59:00Z',
    maxMarks: 2,
  },
  {
    id: 'QZ002',
    title: 'Science Basics Quiz',
    subjectId: 'SUB03',
    classId: 'CLS01',
    durationMinutes: 20,
    questionIds: ['Q004'],
    status: 'draft',
    startAt: null,
    endAt: null,
    maxMarks: 2,
  },
];

const quizAttempts = [
  {
    id: 'QA001',
    quizId: 'QZ001',
    studentId: 'STU001',
    answers: { Q001: 1, Q002: 2 },
    score: 2,
    maxMarks: 2,
    submittedAt: '2025-03-10T10:15:00Z',
  },
];

const assignments = [
  {
    id: 'ASN001',
    title: 'English Essay — My Favorite Season',
    subjectId: 'SUB01',
    classId: 'CLS01',
    maxMarks: 20,
    dueDate: '2025-02-28',
    status: 'closed',
  },
  {
    id: 'ASN002',
    title: 'Science Project — Plant Growth',
    subjectId: 'SUB03',
    classId: 'CLS01',
    maxMarks: 50,
    dueDate: '2025-04-15',
    status: 'open',
  },
  {
    id: 'ASN003',
    title: 'Math Worksheet — Fractions',
    subjectId: 'SUB02',
    classId: 'CLS02',
    maxMarks: 25,
    dueDate: '2025-03-20',
    status: 'open',
  },
];

const assignmentMarks = [
  { id: 'AM001', assignmentId: 'ASN001', studentId: 'STU001', obtainedMarks: 17, remarks: 'Well structured essay' },
  { id: 'AM002', assignmentId: 'ASN001', studentId: 'STU002', obtainedMarks: 19, remarks: 'Creative and polished' },
  { id: 'AM003', assignmentId: 'ASN002', studentId: 'STU001', obtainedMarks: 42, remarks: 'Good observations' },
];

const feeStructures = [
  {
    id: 'FS001',
    classId: 'CLS01',
    sessionId: 'AS2024',
    monthlyFee: 8000,
    annualFee: 90000,
    admissionFee: 15000,
    otherFees: [
      { name: 'Lab Fee', amount: 2000 },
      { name: 'Sports Fee', amount: 1500 },
    ],
    lateFeePerDay: 50,
    lateFeeCap: 1500,
  },
  {
    id: 'FS002',
    classId: 'CLS02',
    sessionId: 'AS2024',
    monthlyFee: 8500,
    annualFee: 95000,
    admissionFee: 15000,
    otherFees: [
      { name: 'Lab Fee', amount: 2500 },
      { name: 'Sports Fee', amount: 1500 },
    ],
    lateFeePerDay: 50,
    lateFeeCap: 1500,
  },
  {
    id: 'FS003',
    classId: 'CLS03',
    sessionId: 'AS2024',
    monthlyFee: 9000,
    annualFee: 100000,
    admissionFee: 18000,
    otherFees: [
      { name: 'Lab Fee', amount: 2500 },
      { name: 'Computer Fee', amount: 2000 },
    ],
    lateFeePerDay: 75,
    lateFeeCap: 2000,
  },
  {
    id: 'FS004',
    classId: 'CLS04',
    sessionId: 'AS2024',
    monthlyFee: 9500,
    annualFee: 105000,
    admissionFee: 18000,
    otherFees: [
      { name: 'Lab Fee', amount: 3000 },
      { name: 'Computer Fee', amount: 2000 },
    ],
    lateFeePerDay: 75,
    lateFeeCap: 2000,
  },
  {
    id: 'FS005',
    classId: 'CLS05',
    sessionId: 'AS2024',
    monthlyFee: 10000,
    annualFee: 110000,
    admissionFee: 20000,
    otherFees: [
      { name: 'Lab Fee', amount: 3000 },
      { name: 'Exam Fee', amount: 2500 },
    ],
    lateFeePerDay: 100,
    lateFeeCap: 2500,
  },
];

const scholarships = [
  {
    id: 'SCH001',
    studentId: 'STU002',
    type: 'merit',
    discountType: 'percent',
    value: 25,
    reason: 'Merit scholarship — top performer',
    sessionId: 'AS2024',
    status: 'active',
  },
  {
    id: 'SCH002',
    studentId: 'STU005',
    type: 'need',
    discountType: 'fixed',
    value: 2000,
    reason: 'Need-based tuition support',
    sessionId: 'AS2024',
    status: 'active',
  },
];

const feeInvoices = [
  {
    id: 'INV001',
    invoiceNumber: 'INV-2025-001',
    studentId: 'STU001',
    classId: 'CLS01',
    sessionId: 'AS2024',
    type: 'monthly',
    period: '2025-01',
    baseAmount: 8000,
    discount: 0,
    lateFee: 0,
    totalAmount: 8000,
    paidAmount: 8000,
    dueDate: '2025-01-10',
    status: 'paid',
    createdAt: '2025-01-01T08:00:00Z',
  },
  {
    id: 'INV002',
    invoiceNumber: 'INV-2025-002',
    studentId: 'STU001',
    classId: 'CLS01',
    sessionId: 'AS2024',
    type: 'monthly',
    period: '2025-02',
    baseAmount: 8000,
    discount: 0,
    lateFee: 250,
    totalAmount: 8250,
    paidAmount: 0,
    dueDate: '2025-02-10',
    status: 'overdue',
    createdAt: '2025-02-01T08:00:00Z',
  },
  {
    id: 'INV003',
    invoiceNumber: 'INV-2025-003',
    studentId: 'STU002',
    classId: 'CLS01',
    sessionId: 'AS2024',
    type: 'monthly',
    period: '2025-02',
    baseAmount: 8000,
    discount: 2000,
    lateFee: 0,
    totalAmount: 6000,
    paidAmount: 3000,
    dueDate: '2025-02-10',
    status: 'partial',
    createdAt: '2025-02-01T08:00:00Z',
  },
  {
    id: 'INV004',
    invoiceNumber: 'INV-2025-004',
    studentId: 'STU003',
    classId: 'CLS02',
    sessionId: 'AS2024',
    type: 'monthly',
    period: '2025-02',
    baseAmount: 8500,
    discount: 0,
    lateFee: 0,
    totalAmount: 8500,
    paidAmount: 0,
    dueDate: '2025-02-10',
    status: 'pending',
    createdAt: '2025-02-01T08:00:00Z',
  },
  {
    id: 'INV005',
    invoiceNumber: 'INV-2025-005',
    studentId: 'STU005',
    classId: 'CLS05',
    sessionId: 'AS2024',
    type: 'annual',
    period: '2024-2025',
    baseAmount: 110000,
    discount: 2000,
    lateFee: 0,
    totalAmount: 108000,
    paidAmount: 36000,
    dueDate: '2024-09-30',
    status: 'partial',
    createdAt: '2024-08-15T08:00:00Z',
  },
];

const installments = [
  { id: 'INST001', invoiceId: 'INV005', number: 1, amount: 36000, dueDate: '2024-09-30', status: 'paid', paidAt: '2024-09-28T11:00:00Z' },
  { id: 'INST002', invoiceId: 'INV005', number: 2, amount: 36000, dueDate: '2025-01-31', status: 'pending', paidAt: null },
  { id: 'INST003', invoiceId: 'INV005', number: 3, amount: 36000, dueDate: '2025-04-30', status: 'pending', paidAt: null },
  { id: 'INST004', invoiceId: 'INV003', number: 1, amount: 3000, dueDate: '2025-02-10', status: 'paid', paidAt: '2025-02-08T09:30:00Z' },
  { id: 'INST005', invoiceId: 'INV003', number: 2, amount: 3000, dueDate: '2025-02-25', status: 'pending', paidAt: null },
];

const payments = [
  {
    id: 'PAY001',
    receiptNumber: 'RCP-2025-001',
    invoiceId: 'INV001',
    studentId: 'STU001',
    amount: 8000,
    method: 'online',
    status: 'completed',
    paidAt: '2025-01-08T14:20:00Z',
    note: 'January tuition',
  },
  {
    id: 'PAY002',
    receiptNumber: 'RCP-2025-002',
    invoiceId: 'INV003',
    studentId: 'STU002',
    amount: 3000,
    method: 'online',
    status: 'completed',
    paidAt: '2025-02-08T09:30:00Z',
    note: 'First installment',
  },
  {
    id: 'PAY003',
    receiptNumber: 'RCP-2024-088',
    invoiceId: 'INV005',
    studentId: 'STU005',
    amount: 36000,
    method: 'bank_transfer',
    status: 'completed',
    paidAt: '2024-09-28T11:00:00Z',
    note: 'Annual fee installment 1',
  },
];

const refunds = [
  {
    id: 'REF001',
    paymentId: 'PAY001',
    studentId: 'STU001',
    amount: 500,
    reason: 'Overpayment adjustment',
    status: 'completed',
    processedAt: '2025-01-20T12:00:00Z',
  },
];

const feeReminders = [
  {
    id: 'REM001',
    studentId: 'STU001',
    invoiceId: 'INV002',
    channel: 'email',
    message: 'Reminder: February fee of PKR 8,250 is overdue. Please pay at the earliest.',
    sentAt: '2025-02-15T09:00:00Z',
  },
  {
    id: 'REM002',
    studentId: 'STU003',
    invoiceId: 'INV004',
    channel: 'sms',
    message: 'Friendly reminder: February fee due on 10 Feb. Outstanding PKR 8,500.',
    sentAt: '2025-02-08T10:00:00Z',
  },
];

const expenses = [
  { id: 'EXP001', category: 'Utilities', amount: 45000, date: '2025-01-15', description: 'Electricity & water — January', paymentMethod: 'bank_transfer' },
  { id: 'EXP002', category: 'Salaries', amount: 850000, date: '2025-01-28', description: 'Staff salaries — January', paymentMethod: 'bank_transfer' },
  { id: 'EXP003', category: 'Supplies', amount: 22000, date: '2025-02-05', description: 'Classroom stationery and lab supplies', paymentMethod: 'cash' },
  { id: 'EXP004', category: 'Maintenance', amount: 18000, date: '2025-02-10', description: 'AC servicing and minor repairs', paymentMethod: 'cash' },
];

// ——— HR ———
const staffAttendance = [
  { id: 'SA001', staffId: 'T001', date: '2025-02-10', status: 'present', checkIn: '07:55', checkOut: '15:10' },
  { id: 'SA002', staffId: 'T002', date: '2025-02-10', status: 'present', checkIn: '08:00', checkOut: '15:05' },
  { id: 'SA003', staffId: 'T003', date: '2025-02-10', status: 'late', checkIn: '08:25', checkOut: '15:00' },
  { id: 'SA004', staffId: 'T004', date: '2025-02-10', status: 'absent', checkIn: null, checkOut: null },
  { id: 'SA005', staffId: 'T001', date: '2025-02-11', status: 'present', checkIn: '07:50', checkOut: '15:15' },
  { id: 'SA006', staffId: 'T005', date: '2025-02-11', status: 'present', checkIn: '07:58', checkOut: '15:00' },
  { id: 'SA007', staffId: 'T009', date: '2025-02-11', status: 'present', checkIn: '08:00', checkOut: '14:30' },
];

const leaveRequests = [
  {
    id: 'LV001',
    staffId: 'T004',
    type: 'sick',
    startDate: '2025-02-10',
    endDate: '2025-02-11',
    days: 2,
    reason: 'Fever and flu',
    status: 'approved',
    approvedBy: 'T007',
    reviewedAt: '2025-02-09T10:00:00Z',
  },
  {
    id: 'LV002',
    staffId: 'T001',
    type: 'casual',
    startDate: '2025-03-05',
    endDate: '2025-03-05',
    days: 1,
    reason: 'Personal errand',
    status: 'pending',
    approvedBy: null,
    reviewedAt: null,
  },
  {
    id: 'LV003',
    staffId: 'T006',
    type: 'annual',
    startDate: '2025-04-01',
    endDate: '2025-04-05',
    days: 5,
    reason: 'Family trip',
    status: 'pending',
    approvedBy: null,
    reviewedAt: null,
  },
];

const payrollRecords = [
  {
    id: 'PRY001',
    staffId: 'T001',
    month: '2025-01',
    basicSalary: 75000,
    allowances: 15000,
    deductions: 5000,
    netSalary: 85000,
    status: 'paid',
    paidAt: '2025-01-28T10:00:00Z',
    slipNumber: 'SLIP-2025-001',
  },
  {
    id: 'PRY002',
    staffId: 'T002',
    month: '2025-01',
    basicSalary: 80000,
    allowances: 18000,
    deductions: 6000,
    netSalary: 92000,
    status: 'paid',
    paidAt: '2025-01-28T10:00:00Z',
    slipNumber: 'SLIP-2025-002',
  },
  {
    id: 'PRY003',
    staffId: 'T001',
    month: '2025-02',
    basicSalary: 75000,
    allowances: 15000,
    deductions: 5000,
    netSalary: 85000,
    status: 'draft',
    paidAt: null,
    slipNumber: 'SLIP-2025-011',
  },
];

const staffPerformance = [
  {
    id: 'PERF001',
    staffId: 'T001',
    sessionId: 'AS2024',
    rating: 4.5,
    punctuality: 5,
    teachingQuality: 4.5,
    studentFeedback: 4.6,
    remarks: 'Excellent classroom management and results',
    reviewedBy: 'T007',
    reviewedAt: '2024-12-15',
  },
  {
    id: 'PERF002',
    staffId: 'T002',
    sessionId: 'AS2024',
    rating: 4.2,
    punctuality: 4,
    teachingQuality: 4.5,
    studentFeedback: 4.0,
    remarks: 'Strong subject knowledge; encourage more extracurricular involvement',
    reviewedBy: 'T007',
    reviewedAt: '2024-12-15',
  },
  {
    id: 'PERF003',
    staffId: 'T003',
    sessionId: 'AS2024',
    rating: 4.0,
    punctuality: 3.5,
    teachingQuality: 4.2,
    studentFeedback: 4.1,
    remarks: 'Good performance; improve punctuality',
    reviewedBy: 'T007',
    reviewedAt: '2024-12-16',
  },
];

// ——— Transport ———
const transportDrivers = [
  {
    id: 'DRV001',
    name: 'Muhammad Asif',
    phone: '+92-300-2221001',
    licenseNumber: 'LHR-DRV-99881',
    role: 'driver',
    status: 'active',
    joinDate: '2020-03-01',
  },
  {
    id: 'DRV002',
    name: 'Kamran Ali',
    phone: '+92-300-2221002',
    licenseNumber: 'KHI-DRV-55442',
    role: 'driver',
    status: 'active',
    joinDate: '2021-06-15',
  },
  {
    id: 'CON001',
    name: 'Rashid Iqbal',
    phone: '+92-300-2222001',
    licenseNumber: null,
    role: 'conductor',
    status: 'active',
    joinDate: '2020-03-01',
  },
  {
    id: 'CON002',
    name: 'Farhan Shah',
    phone: '+92-300-2222002',
    licenseNumber: null,
    role: 'conductor',
    status: 'active',
    joinDate: '2021-06-15',
  },
];

const buses = [
  {
    id: 'BUS001',
    number: 'BUS-01',
    plateNumber: 'LES-2024',
    capacity: 40,
    driverId: 'DRV001',
    conductorId: 'CON001',
    routeId: 'RT001',
    status: 'active',
    gpsLat: 24.8607,
    gpsLng: 67.0011,
    lastGpsAt: '2025-02-11T07:45:00Z',
  },
  {
    id: 'BUS002',
    number: 'BUS-02',
    plateNumber: 'LES-2025',
    capacity: 35,
    driverId: 'DRV002',
    conductorId: 'CON002',
    routeId: 'RT002',
    status: 'active',
    gpsLat: 31.5204,
    gpsLng: 74.3587,
    lastGpsAt: '2025-02-11T07:50:00Z',
  },
];

const transportRoutes = [
  {
    id: 'RT001',
    name: 'North Route — Gulshan / Clifton',
    description: 'Morning pickup from Gulshan and Clifton areas',
    departureTime: '07:00',
    arrivalTime: '07:50',
    status: 'active',
  },
  {
    id: 'RT002',
    name: 'East Route — DHA / Model Town',
    description: 'Covers DHA Phase 5 and Model Town',
    departureTime: '06:50',
    arrivalTime: '07:45',
    status: 'active',
  },
];

const transportStops = [
  { id: 'STP001', routeId: 'RT001', name: 'Gulshan Block 2', sequence: 1, pickupTime: '07:05', dropTime: '14:40', lat: 24.9056, lng: 67.0822 },
  { id: 'STP002', routeId: 'RT001', name: 'Clifton Block 2', sequence: 2, pickupTime: '07:20', dropTime: '14:25', lat: 24.8138, lng: 67.0299 },
  { id: 'STP003', routeId: 'RT001', name: 'School Gate', sequence: 3, pickupTime: '07:50', dropTime: '14:00', lat: 24.8607, lng: 67.0011 },
  { id: 'STP004', routeId: 'RT002', name: 'DHA Phase 5', sequence: 1, pickupTime: '06:55', dropTime: '14:35', lat: 31.4697, lng: 74.4081 },
  { id: 'STP005', routeId: 'RT002', name: 'Model Town', sequence: 2, pickupTime: '07:15', dropTime: '14:20', lat: 31.4800, lng: 74.3200 },
  { id: 'STP006', routeId: 'RT002', name: 'School Gate', sequence: 3, pickupTime: '07:45', dropTime: '14:00', lat: 31.5204, lng: 74.3587 },
];

const studentBusAllocations = [
  { id: 'SBA001', studentId: 'STU001', busId: 'BUS001', routeId: 'RT001', stopId: 'STP002', status: 'active' },
  { id: 'SBA002', studentId: 'STU002', busId: 'BUS001', routeId: 'RT001', stopId: 'STP001', status: 'active' },
  { id: 'SBA003', studentId: 'STU003', busId: 'BUS002', routeId: 'RT002', stopId: 'STP005', status: 'active' },
  { id: 'SBA004', studentId: 'STU005', busId: 'BUS002', routeId: 'RT002', stopId: 'STP004', status: 'active' },
];

const busAttendance = [
  { id: 'BA001', busId: 'BUS001', studentId: 'STU001', date: '2025-02-11', trip: 'pickup', status: 'boarded', time: '07:22', stopId: 'STP002' },
  { id: 'BA002', busId: 'BUS001', studentId: 'STU002', date: '2025-02-11', trip: 'pickup', status: 'boarded', time: '07:08', stopId: 'STP001' },
  { id: 'BA003', busId: 'BUS001', studentId: 'STU001', date: '2025-02-11', trip: 'dropoff', status: 'dropped', time: '14:28', stopId: 'STP002' },
  { id: 'BA004', busId: 'BUS002', studentId: 'STU003', date: '2025-02-11', trip: 'pickup', status: 'absent', time: null, stopId: 'STP005' },
  { id: 'BA005', busId: 'BUS002', studentId: 'STU005', date: '2025-02-11', trip: 'pickup', status: 'boarded', time: '06:58', stopId: 'STP004' },
];

const routeNotifications = [
  {
    id: 'RN001',
    routeId: 'RT001',
    busId: 'BUS001',
    type: 'delay',
    message: 'BUS-01 is running 10 minutes late due to traffic near Clifton.',
    sentAt: '2025-02-11T07:15:00Z',
    channel: 'sms',
  },
  {
    id: 'RN002',
    routeId: 'RT002',
    busId: 'BUS002',
    type: 'arrival',
    message: 'BUS-02 approaching Model Town stop — ETA 3 minutes.',
    sentAt: '2025-02-11T07:12:00Z',
    channel: 'push',
  },
];

// ——— Health & Safety ———
const vaccinations = [
  { id: 'VAC001', studentId: 'STU001', vaccine: 'MMR', dose: '2nd', date: '2023-05-10', administeredBy: 'Dr. Rizwan', notes: '' },
  { id: 'VAC002', studentId: 'STU001', vaccine: 'Hepatitis B', dose: '3rd', date: '2022-11-02', administeredBy: 'Clinic', notes: '' },
  { id: 'VAC003', studentId: 'STU002', vaccine: 'MMR', dose: '2nd', date: '2023-06-15', administeredBy: 'Dr. Mehreen', notes: '' },
  { id: 'VAC004', studentId: 'STU002', vaccine: 'Influenza', dose: 'Annual', date: '2024-10-01', administeredBy: 'School Nurse', notes: 'School camp' },
  { id: 'VAC005', studentId: 'STU003', vaccine: 'Tetanus', dose: 'Booster', date: '2024-01-20', administeredBy: 'Dr. Asim', notes: '' },
  { id: 'VAC006', studentId: 'STU005', vaccine: 'COVID-19', dose: '2nd', date: '2023-08-12', administeredBy: 'Govt Camp', notes: '' },
];

const medicalIncidents = [
  {
    id: 'MI001',
    studentId: 'STU002',
    type: 'asthma',
    date: '2025-01-20',
    time: '10:30',
    description: 'Mild asthma attack during PE. Inhaler administered.',
    actionTaken: 'Rest in clinic 30 min, parent informed',
    severity: 'mild',
    treatedBy: 'T009',
    followUp: 'Monitor during outdoor activities',
  },
  {
    id: 'MI002',
    studentId: 'STU001',
    type: 'injury',
    date: '2025-02-05',
    time: '11:15',
    description: 'Minor scrape on knee during recess.',
    actionTaken: 'Cleaned and bandaged',
    severity: 'minor',
    treatedBy: 'T009',
    followUp: 'None',
  },
];

const clinicVisits = [
  {
    id: 'CV001',
    studentId: 'STU002',
    date: '2025-01-20',
    time: '10:35',
    chiefComplaint: 'Difficulty breathing',
    diagnosis: 'Asthma flare',
    treatment: 'Inhaler + rest',
    nurseId: 'T009',
    disposition: 'Returned to class',
  },
  {
    id: 'CV002',
    studentId: 'STU004',
    date: '2025-02-08',
    time: '09:40',
    chiefComplaint: 'Headache',
    diagnosis: 'Mild headache',
    treatment: 'Rest, water, observation',
    nurseId: 'T009',
    disposition: 'Returned to class',
  },
  {
    id: 'CV003',
    studentId: 'STU001',
    date: '2025-02-05',
    time: '11:20',
    chiefComplaint: 'Knee scrape',
    diagnosis: 'Minor abrasion',
    treatment: 'Antiseptic + bandage',
    nurseId: 'T009',
    disposition: 'Returned to class',
  },
];

// ——— School Administration ———
const campuses = [
  {
    id: 'CAM01',
    name: 'Main Campus',
    code: 'MAIN',
    address: '100 Education Avenue, Karachi',
    phone: '+92-21-111000111',
    email: 'main@school.edu',
    principal: 'Ms. Ayesha Noor',
    status: 'active',
  },
  {
    id: 'CAM02',
    name: 'North Annex',
    code: 'NORTH',
    address: '22 Learning Lane, Karachi',
    phone: '+92-21-111000222',
    email: 'north@school.edu',
    principal: 'Mr. Ali Raza',
    status: 'active',
  },
];

const buildings = [
  { id: 'BLD01', campusId: 'CAM01', name: 'Academic Block A', floors: 3, yearBuilt: 2010 },
  { id: 'BLD02', campusId: 'CAM01', name: 'Science & Labs', floors: 2, yearBuilt: 2015 },
  { id: 'BLD03', campusId: 'CAM01', name: 'Admin Block', floors: 2, yearBuilt: 2008 },
  { id: 'BLD04', campusId: 'CAM02', name: 'Annex Wing', floors: 2, yearBuilt: 2018 },
];

const rooms = [
  { id: 'RM001', buildingId: 'BLD01', name: 'Room 101', type: 'classroom', capacity: 30, floor: 1, classId: 'CLS01', sectionId: 'SEC01A' },
  { id: 'RM002', buildingId: 'BLD01', name: 'Room 102', type: 'classroom', capacity: 30, floor: 1, classId: 'CLS01', sectionId: 'SEC01B' },
  { id: 'RM003', buildingId: 'BLD01', name: 'Room 201', type: 'classroom', capacity: 30, floor: 2, classId: 'CLS02', sectionId: 'SEC02A' },
  { id: 'RM004', buildingId: 'BLD01', name: 'Room 202', type: 'classroom', capacity: 30, floor: 2, classId: 'CLS03', sectionId: 'SEC03B' },
  { id: 'RM005', buildingId: 'BLD02', name: 'Science Lab 1', type: 'lab', capacity: 25, floor: 1, classId: null, sectionId: null },
  { id: 'RM006', buildingId: 'BLD02', name: 'Computer Lab', type: 'lab', capacity: 30, floor: 2, classId: null, sectionId: null },
  { id: 'RM007', buildingId: 'BLD03', name: 'Conference Room', type: 'meeting', capacity: 20, floor: 1, classId: null, sectionId: null },
  { id: 'RM008', buildingId: 'BLD03', name: 'Clinic', type: 'clinic', capacity: 8, floor: 1, classId: null, sectionId: null },
  { id: 'RM009', buildingId: 'BLD04', name: 'Annex 101', type: 'classroom', capacity: 28, floor: 1, classId: 'CLS04', sectionId: 'SEC04A' },
];

const calendarEvents = [
  {
    id: 'EV001',
    title: 'Midterm Examinations',
    type: 'exam',
    startDate: '2024-12-01',
    endDate: '2024-12-10',
    description: 'Midterm exams for all classes',
    sessionId: 'AS2024',
  },
  {
    id: 'EV002',
    title: 'Annual Sports Day',
    type: 'event',
    startDate: '2025-02-20',
    endDate: '2025-02-20',
    description: 'Inter-house sports competition',
    sessionId: 'AS2024',
  },
  {
    id: 'EV003',
    title: 'Parent-Teacher Meeting',
    type: 'event',
    startDate: '2025-03-15',
    endDate: '2025-03-15',
    description: 'PTM for Classes 1–5',
    sessionId: 'AS2024',
  },
  {
    id: 'EV004',
    title: 'Final Examinations',
    type: 'exam',
    startDate: '2025-05-05',
    endDate: '2025-05-15',
    description: 'End-of-year finals',
    sessionId: 'AS2024',
  },
];

const holidays = [
  { id: 'HOL001', name: 'Independence Day', date: '2024-08-14', type: 'national', sessionId: 'AS2024' },
  { id: 'HOL002', name: 'Iqbal Day', date: '2024-11-09', type: 'national', sessionId: 'AS2024' },
  { id: 'HOL003', name: 'Winter Break', date: '2024-12-20', endDate: '2025-01-05', type: 'break', sessionId: 'AS2024' },
  { id: 'HOL004', name: 'Pakistan Day', date: '2025-03-23', type: 'national', sessionId: 'AS2024' },
  { id: 'HOL005', name: 'Labour Day', date: '2025-05-01', type: 'national', sessionId: 'AS2024' },
];

let counters = {
  app: 5,
  student: 9,
  class: 6,
  section: 100,
  subject: 9,
  promotion: 3,
  transfer: 2,
  exam: 4,
  examSchedule: 9,
  mark: 11,
  remark: 3,
  question: 6,
  quiz: 3,
  quizAttempt: 2,
  assignment: 4,
  assignmentMark: 4,
  feeStructure: 6,
  scholarship: 3,
  invoice: 6,
  installment: 6,
  payment: 4,
  refund: 2,
  reminder: 3,
  expense: 5,
  staff: 10,
  department: 8,
  designation: 9,
  staffAttendance: 8,
  leave: 4,
  payroll: 4,
  performance: 4,
  driver: 5,
  bus: 3,
  route: 3,
  stop: 7,
  busAllocation: 5,
  busAttendance: 6,
  routeNotification: 3,
  vaccination: 7,
  medicalIncident: 3,
  clinicVisit: 4,
  campus: 3,
  building: 5,
  room: 10,
  calendarEvent: 5,
  holiday: 6,
};

function generateStudentId() {
  const year = new Date().getFullYear();
  const num = String(counters.student).padStart(3, '0');
  counters.student += 1;
  return `SID-${year}-${num}`;
}

function generateApplicationNumber() {
  const num = String(counters.app).padStart(3, '0');
  counters.app += 1;
  return `ADM-2025-${num}`;
}

function getSectionStrength(sectionId) {
  return students.filter((s) => s.sectionId === sectionId && s.status === 'active').length;
}

function enrichClass(cls) {
  const sections = cls.sections.map((sec) => ({
    ...sec,
    currentStrength: getSectionStrength(sec.id),
    availableSeats: sec.capacity - getSectionStrength(sec.id),
  }));
  const currentStrength = sections.reduce((sum, s) => sum + s.currentStrength, 0);
  const subjectTeachers = cls.subjectTeachers.map((st) => {
    const subject = subjects.find((s) => s.id === st.subjectId);
    const teacher = teachers.find((t) => t.id === st.teacherId);
    return { ...st, subject, teacher };
  });
  return {
    ...cls,
    sections,
    subjectTeachers,
    currentStrength,
    availableSeats: cls.capacity - currentStrength,
  };
}

function enrichStudent(student) {
  const classInfo = classes.find((c) => c.id === student.classId);
  const section = classInfo?.sections.find((s) => s.id === student.sectionId);
  const session = academicSessions.find((s) => s.id === student.academicSessionId);
  return {
    ...student,
    className: classInfo?.name || null,
    sectionName: section?.name || null,
    sessionName: session?.name || null,
    qrPayload: JSON.stringify({
      studentId: student.studentId,
      name: `${student.firstName} ${student.lastName}`,
      class: classInfo?.name,
      section: section?.name,
    }),
  };
}

function enrichApplication(app) {
  const appliedClass = classes.find((c) => c.id === app.appliedClassId);
  return {
    ...app,
    appliedClassName: appliedClass?.name || null,
  };
}

function calculateGrade(percentage) {
  const pct = Number(percentage) || 0;
  return gradeScale.find((g) => pct >= g.min) || gradeScale[gradeScale.length - 1];
}

function enrichMark(mark) {
  const percentage = mark.maxMarks ? (mark.obtainedMarks / mark.maxMarks) * 100 : 0;
  const gradeInfo = calculateGrade(percentage);
  const subject = subjects.find((s) => s.id === mark.subjectId);
  const student = students.find((s) => s.id === mark.studentId);
  return {
    ...mark,
    percentage: Math.round(percentage * 100) / 100,
    grade: gradeInfo.grade,
    gpa: gradeInfo.gpa,
    subjectName: subject?.name || null,
    studentName: student ? `${student.firstName} ${student.lastName}` : null,
    studentCode: student?.studentId || null,
  };
}

function enrichExam(exam) {
  const cls = classes.find((c) => c.id === exam.classId);
  const session = academicSessions.find((s) => s.id === exam.sessionId);
  const schedules = examSchedules
    .filter((s) => s.examId === exam.id)
    .map((s) => ({
      ...s,
      subjectName: subjects.find((sub) => sub.id === s.subjectId)?.name || null,
    }));
  return {
    ...exam,
    className: cls?.name || null,
    sessionName: session?.name || null,
    schedules,
  };
}

function buildReportCard(examId, studentId) {
  const exam = exams.find((e) => e.id === examId);
  if (!exam) return null;
  const student = students.find((s) => s.id === studentId);
  if (!student) return null;

  const studentMarks = marks
    .filter((m) => m.examId === examId && m.studentId === studentId)
    .map(enrichMark);

  const totalObtained = studentMarks.reduce((s, m) => s + m.obtainedMarks, 0);
  const totalMax = studentMarks.reduce((s, m) => s + m.maxMarks, 0);
  const percentage = totalMax ? Math.round((totalObtained / totalMax) * 10000) / 100 : 0;
  const gradeInfo = calculateGrade(percentage);
  const avgGpa =
    studentMarks.length > 0
      ? Math.round(
          (studentMarks.reduce((s, m) => s + m.gpa, 0) / studentMarks.length) * 100
        ) / 100
      : 0;

  const remark = teacherRemarks.find((r) => r.examId === examId && r.studentId === studentId);

  const classStudents = students.filter(
    (s) => s.classId === exam.classId && s.status === 'active'
  );
  const rankings = classStudents
    .map((s) => {
      const sm = marks.filter((m) => m.examId === examId && m.studentId === s.id);
      const obt = sm.reduce((a, m) => a + m.obtainedMarks, 0);
      const max = sm.reduce((a, m) => a + m.maxMarks, 0);
      return {
        studentId: s.id,
        percentage: max ? (obt / max) * 100 : 0,
        totalObtained: obt,
      };
    })
    .filter((r) => r.totalObtained > 0)
    .sort((a, b) => b.percentage - a.percentage);

  const rankIndex = rankings.findIndex((r) => r.studentId === studentId);
  const position = rankIndex >= 0 ? rankIndex + 1 : null;

  return {
    exam: enrichExam(exam),
    student: enrichStudent(student),
    subjects: studentMarks,
    totalObtained,
    totalMax,
    percentage,
    grade: gradeInfo.grade,
    gpa: avgGpa,
    position,
    classSize: rankings.length || classStudents.length,
    teacherRemarks: remark?.remarks || null,
    published: exam.status === 'published',
  };
}

function getClassRanks(examId) {
  const exam = exams.find((e) => e.id === examId);
  if (!exam) return [];
  const classStudents = students.filter(
    (s) => s.classId === exam.classId && s.status === 'active'
  );
  const rankings = classStudents
    .map((s) => {
      const card = buildReportCard(examId, s.id);
      return card && card.subjects.length
        ? {
            studentId: s.id,
            studentCode: s.studentId,
            name: `${s.firstName} ${s.lastName}`,
            rollNumber: s.rollNumber,
            percentage: card.percentage,
            gpa: card.gpa,
            grade: card.grade,
            totalObtained: card.totalObtained,
            totalMax: card.totalMax,
          }
        : null;
    })
    .filter(Boolean)
    .sort((a, b) => b.percentage - a.percentage)
    .map((r, i) => ({ ...r, position: i + 1 }));
  return rankings;
}

function enrichQuiz(quiz) {
  const subject = subjects.find((s) => s.id === quiz.subjectId);
  const cls = classes.find((c) => c.id === quiz.classId);
  const qs = quiz.questionIds
    .map((id) => questions.find((q) => q.id === id))
    .filter(Boolean);
  return {
    ...quiz,
    subjectName: subject?.name || null,
    className: cls?.name || null,
    questions: qs,
    questionCount: qs.length,
  };
}

function enrichInvoice(inv) {
  const student = students.find((s) => s.id === inv.studentId);
  const cls = classes.find((c) => c.id === inv.classId);
  const outstanding = Math.max(0, inv.totalAmount - inv.paidAmount);
  return {
    ...inv,
    studentName: student ? `${student.firstName} ${student.lastName}` : null,
    studentCode: student?.studentId || null,
    className: cls?.name || null,
    outstanding,
  };
}

function enrichPayment(pay) {
  const student = students.find((s) => s.id === pay.studentId);
  const invoice = feeInvoices.find((i) => i.id === pay.invoiceId);
  return {
    ...pay,
    studentName: student ? `${student.firstName} ${student.lastName}` : null,
    studentCode: student?.studentId || null,
    invoiceNumber: invoice?.invoiceNumber || null,
  };
}

function getFinancialSummary() {
  const income = payments
    .filter((p) => p.status === 'completed')
    .reduce((s, p) => s + p.amount, 0);
  const refundTotal = refunds
    .filter((r) => r.status === 'completed')
    .reduce((s, r) => s + r.amount, 0);
  const expenseTotal = expenses.reduce((s, e) => s + e.amount, 0);
  const outstanding = feeInvoices.reduce(
    (s, inv) => s + Math.max(0, inv.totalAmount - inv.paidAmount),
    0
  );
  const collected = feeInvoices.reduce((s, inv) => s + inv.paidAmount, 0);
  return {
    totalIncome: income,
    totalRefunds: refundTotal,
    netIncome: income - refundTotal,
    totalExpenses: expenseTotal,
    netBalance: income - refundTotal - expenseTotal,
    outstandingFees: outstanding,
    feesCollected: collected,
    overdueInvoices: feeInvoices.filter((i) => i.status === 'overdue').length,
    pendingInvoices: feeInvoices.filter((i) =>
      ['pending', 'partial', 'overdue'].includes(i.status)
    ).length,
  };
}

function enrichStaff(staff) {
  const department = departments.find((d) => d.id === staff.departmentId);
  const designation = designations.find((d) => d.id === staff.designationId);
  const workload = classes.reduce((count, cls) => {
    const assigned = (cls.subjectTeachers || []).filter((st) => st.teacherId === staff.id).length;
    return count + assigned;
  }, 0);
  return {
    ...staff,
    departmentName: department?.name || null,
    designationTitle: designation?.title || null,
    workloadSubjects: workload,
  };
}

function getTeacherWorkload(staffId) {
  const staff = teachers.find((t) => t.id === staffId);
  if (!staff) return null;
  const assignments = [];
  classes.forEach((cls) => {
    (cls.subjectTeachers || []).forEach((st) => {
      if (st.teacherId === staffId) {
        const subject = subjects.find((s) => s.id === st.subjectId);
        assignments.push({
          classId: cls.id,
          className: cls.name,
          subjectId: st.subjectId,
          subjectName: subject?.name || null,
          sections: cls.sections.length,
        });
      }
    });
  });
  return {
    staff: enrichStaff(staff),
    assignments,
    totalClasses: new Set(assignments.map((a) => a.classId)).size,
    totalSubjects: assignments.length,
  };
}

function enrichBus(bus) {
  const driver = transportDrivers.find((d) => d.id === bus.driverId);
  const conductor = transportDrivers.find((d) => d.id === bus.conductorId);
  const route = transportRoutes.find((r) => r.id === bus.routeId);
  const allocated = studentBusAllocations.filter(
    (a) => a.busId === bus.id && a.status === 'active'
  ).length;
  return {
    ...bus,
    driverName: driver?.name || null,
    conductorName: conductor?.name || null,
    routeName: route?.name || null,
    allocatedStudents: allocated,
    availableSeats: bus.capacity - allocated,
  };
}

function enrichRoute(route) {
  const stops = transportStops
    .filter((s) => s.routeId === route.id)
    .sort((a, b) => a.sequence - b.sequence);
  const bus = buses.find((b) => b.routeId === route.id);
  return {
    ...route,
    stops,
    busNumber: bus?.number || null,
    busId: bus?.id || null,
  };
}

function enrichHealthProfile(student) {
  const enriched = enrichStudent(student);
  return {
    studentId: student.id,
    studentCode: student.studentId,
    name: `${student.firstName} ${student.lastName}`,
    className: enriched.className,
    sectionName: enriched.sectionName,
    bloodGroup: student.bloodGroup || null,
    allergies: student.medical?.allergies || 'None',
    conditions: student.medical?.conditions || 'None',
    medications: student.medical?.medications || 'None',
    doctorName: student.medical?.doctorName || null,
    doctorPhone: student.medical?.doctorPhone || null,
    medicalHistory: student.medical || {},
    emergencyContacts: student.emergencyContacts || [],
    vaccinations: vaccinations.filter((v) => v.studentId === student.id),
    incidents: medicalIncidents.filter((i) => i.studentId === student.id),
    clinicVisits: clinicVisits.filter((c) => c.studentId === student.id),
  };
}

function enrichRoom(room) {
  const building = buildings.find((b) => b.id === room.buildingId);
  const campus = campuses.find((c) => c.id === building?.campusId);
  const cls = classes.find((c) => c.id === room.classId);
  const section = cls?.sections.find((s) => s.id === room.sectionId);
  return {
    ...room,
    buildingName: building?.name || null,
    campusName: campus?.name || null,
    campusId: campus?.id || null,
    className: cls?.name || null,
    sectionName: section?.name || null,
  };
}

function publicUser(user) {
  if (!user) return null;
  const { password, ...safe } = user;
  return safe;
}

function createSession(userId) {
  const token = `tok_${Date.now()}_${Math.random().toString(36).slice(2, 12)}`;
  sessions[token] = { userId, createdAt: new Date().toISOString() };
  return token;
}

function getUserByToken(token) {
  if (!token) return null;
  const session = sessions[token];
  if (!session) return null;
  return users.find((u) => u.id === session.userId) || null;
}

const store = {
  users,
  sessions,
  publicUser,
  createSession,
  getUserByToken,
  teachers,
  departments,
  designations,
  academicSessions,
  subjects,
  classes,
  applications,
  students,
  promotionRecords,
  transferRecords,
  gradeScale,
  exams,
  examSchedules,
  marks,
  teacherRemarks,
  questions,
  onlineQuizzes,
  quizAttempts,
  assignments,
  assignmentMarks,
  feeStructures,
  scholarships,
  feeInvoices,
  installments,
  payments,
  refunds,
  feeReminders,
  expenses,
  staffAttendance,
  leaveRequests,
  payrollRecords,
  staffPerformance,
  transportDrivers,
  buses,
  transportRoutes,
  transportStops,
  studentBusAllocations,
  busAttendance,
  routeNotifications,
  vaccinations,
  medicalIncidents,
  clinicVisits,
  campuses,
  buildings,
  rooms,
  calendarEvents,
  holidays,
  counters,
  generateStudentId,
  generateApplicationNumber,
  getSectionStrength,
  enrichClass,
  enrichStudent,
  enrichApplication,
  calculateGrade,
  enrichMark,
  enrichExam,
  buildReportCard,
  getClassRanks,
  enrichQuiz,
  enrichInvoice,
  enrichPayment,
  getFinancialSummary,
  enrichStaff,
  getTeacherWorkload,
  enrichBus,
  enrichRoute,
  enrichHealthProfile,
  enrichRoom,
};

export default store;
