import { useEffect, useMemo, useState } from 'react';
import { api } from '../api/client';
import { EmptyState, ErrorState, Loading, PageHeader, StatusBadge } from '../components/ui';

const TABS = [
  ['exams', 'Exams & Schedules'],
  ['marks', 'Marks & Grades'],
  ['reports', 'Report Cards & Ranks'],
  ['quizzes', 'Online Quizzes'],
  ['questions', 'Question Bank'],
  ['assignments', 'Assignments'],
];

function moneyPct(n) {
  return `${Number(n || 0).toFixed(1)}%`;
}

export default function Examinations() {
  const [tab, setTab] = useState('exams');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const [exams, setExams] = useState([]);
  const [classes, setClasses] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [students, setStudents] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [quizzes, setQuizzes] = useState([]);
  const [assignments, setAssignments] = useState([]);

  const [selectedExamId, setSelectedExamId] = useState('');
  const [marks, setMarks] = useState([]);
  const [ranks, setRanks] = useState([]);
  const [reportCard, setReportCard] = useState(null);
  const [reportStudentId, setReportStudentId] = useState('');
  const [assignmentMarks, setAssignmentMarks] = useState([]);
  const [selectedAssignmentId, setSelectedAssignmentId] = useState('');

  const [examForm, setExamForm] = useState({
    name: '',
    type: 'midterm',
    classId: '',
    sessionId: '',
    startDate: '',
    endDate: '',
  });
  const [scheduleForm, setScheduleForm] = useState({
    subjectId: '',
    date: '',
    startTime: '09:00',
    endTime: '11:00',
    maxMarks: 100,
    venue: '',
  });
  const [markForm, setMarkForm] = useState({
    studentId: '',
    subjectId: '',
    obtainedMarks: '',
    maxMarks: 100,
    teacherRemarks: '',
  });
  const [remarkForm, setRemarkForm] = useState({ studentId: '', remarks: '' });
  const [questionForm, setQuestionForm] = useState({
    subjectId: '',
    question: '',
    options: ['', '', '', ''],
    correctAnswer: 0,
    difficulty: 'easy',
    marks: 1,
  });
  const [quizForm, setQuizForm] = useState({
    title: '',
    subjectId: '',
    classId: '',
    durationMinutes: 15,
    questionIds: [],
    status: 'draft',
  });
  const [attemptForm, setAttemptForm] = useState({ quizId: '', studentId: '', answers: {} });
  const [assignmentForm, setAssignmentForm] = useState({
    title: '',
    subjectId: '',
    classId: '',
    maxMarks: 20,
    dueDate: '',
  });
  const [asnMarkForm, setAsnMarkForm] = useState({
    studentId: '',
    obtainedMarks: '',
    remarks: '',
  });

  const load = async () => {
    setLoading(true);
    try {
      const [e, c, sub, stu, ses, q, qz, a] = await Promise.all([
        api.getExams(),
        api.getClasses(),
        api.getSubjects(),
        api.getStudents({ status: 'active' }),
        api.getSessions(),
        api.getQuestions(),
        api.getQuizzes(),
        api.getAssignments(),
      ]);
      setExams(e);
      setClasses(c);
      setSubjects(sub);
      setStudents(stu);
      setSessions(ses);
      setQuestions(q);
      setQuizzes(qz);
      setAssignments(a);
      if (!selectedExamId && e[0]) setSelectedExamId(e[0].id);
      if (!examForm.classId && c[0]) {
        setExamForm((f) => ({
          ...f,
          classId: c[0].id,
          sessionId: ses.find((s) => s.isCurrent)?.id || ses[0]?.id || '',
        }));
      }
      if (!selectedAssignmentId && a[0]) setSelectedAssignmentId(a[0].id);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const selectedExam = useMemo(
    () => exams.find((e) => e.id === selectedExamId),
    [exams, selectedExamId]
  );

  const examStudents = useMemo(
    () => students.filter((s) => s.classId === selectedExam?.classId),
    [students, selectedExam]
  );

  useEffect(() => {
    if (!selectedExamId) return;
    api
      .getExamMarks(selectedExamId)
      .then(setMarks)
      .catch((e) => setError(e.message));
    api
      .getExamRanks(selectedExamId)
      .then(setRanks)
      .catch(() => setRanks([]));
  }, [selectedExamId]);

  useEffect(() => {
    if (!selectedAssignmentId) return;
    api
      .getAssignmentMarks(selectedAssignmentId)
      .then(setAssignmentMarks)
      .catch(() => setAssignmentMarks([]));
  }, [selectedAssignmentId]);

  const run = async (fn, successMsg) => {
    setError('');
    setMessage('');
    try {
      await fn();
      setMessage(successMsg);
      await load();
      if (selectedExamId) {
        setMarks(await api.getExamMarks(selectedExamId));
        setRanks(await api.getExamRanks(selectedExamId));
        setExams(await api.getExams());
      }
      if (selectedAssignmentId) {
        setAssignmentMarks(await api.getAssignmentMarks(selectedAssignmentId));
      }
    } catch (e) {
      setError(e.message);
    }
  };

  const createExam = () =>
    run(async () => {
      await api.createExam(examForm);
      setExamForm((f) => ({ ...f, name: '', startDate: '', endDate: '' }));
    }, 'Exam created');

  const addSchedule = () =>
    run(async () => {
      await api.addExamSchedule(selectedExamId, scheduleForm);
      setScheduleForm({
        subjectId: '',
        date: '',
        startTime: '09:00',
        endTime: '11:00',
        maxMarks: 100,
        venue: '',
      });
    }, 'Schedule added');

  const saveMark = () =>
    run(async () => {
      await api.saveExamMarks(selectedExamId, {
        ...markForm,
        obtainedMarks: Number(markForm.obtainedMarks),
        maxMarks: Number(markForm.maxMarks),
      });
      setMarkForm({
        studentId: '',
        subjectId: '',
        obtainedMarks: '',
        maxMarks: 100,
        teacherRemarks: '',
      });
    }, 'Marks saved — grade & GPA calculated');

  const saveRemark = () =>
    run(async () => {
      await api.saveExamRemark(selectedExamId, remarkForm);
      setRemarkForm({ studentId: '', remarks: '' });
    }, 'Teacher remark saved');

  const publish = () =>
    run(() => api.publishExam(selectedExamId), 'Results published');

  const loadReport = async () => {
    setError('');
    try {
      const card = await api.getReportCards(selectedExamId, reportStudentId);
      setReportCard(card);
    } catch (e) {
      setError(e.message);
      setReportCard(null);
    }
  };

  const createQuestion = () =>
    run(async () => {
      await api.createQuestion({
        ...questionForm,
        correctAnswer: Number(questionForm.correctAnswer),
        marks: Number(questionForm.marks),
      });
      setQuestionForm({
        subjectId: '',
        question: '',
        options: ['', '', '', ''],
        correctAnswer: 0,
        difficulty: 'easy',
        marks: 1,
      });
    }, 'Question added to bank');

  const createQuiz = () =>
    run(async () => {
      await api.createQuiz({
        ...quizForm,
        durationMinutes: Number(quizForm.durationMinutes),
      });
      setQuizForm({
        title: '',
        subjectId: '',
        classId: '',
        durationMinutes: 15,
        questionIds: [],
        status: 'draft',
      });
    }, 'Quiz created');

  const publishQuiz = (id) =>
    run(() => api.updateQuiz(id, { status: 'published' }), 'Quiz published');

  const submitAttempt = () =>
    run(async () => {
      const result = await api.attemptQuiz(attemptForm.quizId, {
        studentId: attemptForm.studentId,
        answers: attemptForm.answers,
      });
      setMessage(
        `Quiz submitted — score ${result.score}/${result.maxMarks} (${result.percentage}%)`
      );
      setAttemptForm({ quizId: '', studentId: '', answers: {} });
      await load();
    }, '');

  const createAssignment = () =>
    run(async () => {
      await api.createAssignment({
        ...assignmentForm,
        maxMarks: Number(assignmentForm.maxMarks),
      });
      setAssignmentForm({
        title: '',
        subjectId: '',
        classId: '',
        maxMarks: 20,
        dueDate: '',
      });
    }, 'Assignment created');

  const saveAsnMark = () =>
    run(async () => {
      await api.saveAssignmentMark(selectedAssignmentId, {
        ...asnMarkForm,
        obtainedMarks: Number(asnMarkForm.obtainedMarks),
      });
      setAsnMarkForm({ studentId: '', obtainedMarks: '', remarks: '' });
    }, 'Assignment marks saved');

  if (loading) return <Loading />;

  const attemptQuiz = quizzes.find((q) => q.id === attemptForm.quizId);

  return (
    <div>
      <PageHeader
        title="Examination & Assessment"
        subtitle="Exams, schedules, marks, GPA, report cards, quizzes, and assignments"
      />

      {error && <ErrorState message={error} />}
      {message && <p className="success-text">{message}</p>}

      <div className="filters">
        {TABS.map(([key, label]) => (
          <button
            key={key}
            className={tab === key ? 'chip active' : 'chip'}
            onClick={() => setTab(key)}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === 'exams' && (
        <>
          <section className="panel">
            <div className="panel-head">
              <h2>Create Exam</h2>
            </div>
            <div className="grid-2">
              <label>
                Exam Name
                <input
                  value={examForm.name}
                  onChange={(e) => setExamForm({ ...examForm, name: e.target.value })}
                  placeholder="Midterm Examination"
                />
              </label>
              <label>
                Type
                <select
                  value={examForm.type}
                  onChange={(e) => setExamForm({ ...examForm, type: e.target.value })}
                >
                  <option value="midterm">Midterm</option>
                  <option value="final">Final</option>
                  <option value="quiz">Class Quiz</option>
                  <option value="monthly">Monthly Test</option>
                </select>
              </label>
              <label>
                Class
                <select
                  value={examForm.classId}
                  onChange={(e) => setExamForm({ ...examForm, classId: e.target.value })}
                >
                  {classes.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Session
                <select
                  value={examForm.sessionId}
                  onChange={(e) => setExamForm({ ...examForm, sessionId: e.target.value })}
                >
                  {sessions.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Start Date
                <input
                  type="date"
                  value={examForm.startDate}
                  onChange={(e) => setExamForm({ ...examForm, startDate: e.target.value })}
                />
              </label>
              <label>
                End Date
                <input
                  type="date"
                  value={examForm.endDate}
                  onChange={(e) => setExamForm({ ...examForm, endDate: e.target.value })}
                />
              </label>
            </div>
            <div className="page-actions" style={{ marginTop: '1rem' }}>
              <button className="btn primary" onClick={createExam} disabled={!examForm.name}>
                Create Exam
              </button>
            </div>
          </section>

          <section className="panel">
            <div className="panel-head">
              <h2>Exam List</h2>
            </div>
            <table className="table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Class</th>
                  <th>Type</th>
                  <th>Dates</th>
                  <th>Status</th>
                  <th>Subjects</th>
                </tr>
              </thead>
              <tbody>
                {exams.map((exam) => (
                  <tr
                    key={exam.id}
                    style={{ cursor: 'pointer' }}
                    onClick={() => setSelectedExamId(exam.id)}
                  >
                    <td>
                      <strong>{exam.name}</strong>
                      {selectedExamId === exam.id && ' · selected'}
                    </td>
                    <td>{exam.className}</td>
                    <td>{exam.type}</td>
                    <td>
                      {exam.startDate || '—'} → {exam.endDate || '—'}
                    </td>
                    <td>
                      <StatusBadge status={exam.status} />
                    </td>
                    <td>{exam.schedules?.length || 0}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          {selectedExam && (
            <section className="panel">
              <div className="panel-head">
                <h2>Schedule — {selectedExam.name}</h2>
                {selectedExam.status !== 'published' && (
                  <button className="btn primary" onClick={publish}>
                    Publish Results
                  </button>
                )}
              </div>
              <div className="grid-2">
                <label>
                  Subject
                  <select
                    value={scheduleForm.subjectId}
                    onChange={(e) =>
                      setScheduleForm({ ...scheduleForm, subjectId: e.target.value })
                    }
                  >
                    <option value="">Select</option>
                    {subjects.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  Date
                  <input
                    type="date"
                    value={scheduleForm.date}
                    onChange={(e) => setScheduleForm({ ...scheduleForm, date: e.target.value })}
                  />
                </label>
                <label>
                  Start
                  <input
                    type="time"
                    value={scheduleForm.startTime}
                    onChange={(e) =>
                      setScheduleForm({ ...scheduleForm, startTime: e.target.value })
                    }
                  />
                </label>
                <label>
                  End
                  <input
                    type="time"
                    value={scheduleForm.endTime}
                    onChange={(e) => setScheduleForm({ ...scheduleForm, endTime: e.target.value })}
                  />
                </label>
                <label>
                  Max Marks
                  <input
                    type="number"
                    value={scheduleForm.maxMarks}
                    onChange={(e) =>
                      setScheduleForm({ ...scheduleForm, maxMarks: e.target.value })
                    }
                  />
                </label>
                <label>
                  Venue
                  <input
                    value={scheduleForm.venue}
                    onChange={(e) => setScheduleForm({ ...scheduleForm, venue: e.target.value })}
                  />
                </label>
              </div>
              <div className="page-actions" style={{ marginTop: '1rem' }}>
                <button
                  className="btn"
                  onClick={addSchedule}
                  disabled={!scheduleForm.subjectId || !scheduleForm.date}
                >
                  Add to Schedule
                </button>
              </div>
              <table className="table" style={{ marginTop: '1rem' }}>
                <thead>
                  <tr>
                    <th>Subject</th>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Max</th>
                    <th>Venue</th>
                  </tr>
                </thead>
                <tbody>
                  {(selectedExam.schedules || []).map((s) => (
                    <tr key={s.id}>
                      <td>{s.subjectName}</td>
                      <td>{s.date}</td>
                      <td>
                        {s.startTime} – {s.endTime}
                      </td>
                      <td>{s.maxMarks}</td>
                      <td>{s.venue || '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          )}
        </>
      )}

      {tab === 'marks' && (
        <section className="panel">
          <div className="panel-head">
            <h2>Subject-wise Marks & Grade Calculation</h2>
            <select
              value={selectedExamId}
              onChange={(e) => setSelectedExamId(e.target.value)}
            >
              {exams.map((e) => (
                <option key={e.id} value={e.id}>
                  {e.name} ({e.className})
                </option>
              ))}
            </select>
          </div>
          <div className="grid-2">
            <label>
              Student
              <select
                value={markForm.studentId}
                onChange={(e) => setMarkForm({ ...markForm, studentId: e.target.value })}
              >
                <option value="">Select</option>
                {examStudents.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.firstName} {s.lastName} ({s.studentId})
                  </option>
                ))}
              </select>
            </label>
            <label>
              Subject
              <select
                value={markForm.subjectId}
                onChange={(e) => setMarkForm({ ...markForm, subjectId: e.target.value })}
              >
                <option value="">Select</option>
                {(selectedExam?.schedules || []).map((s) => (
                  <option key={s.subjectId} value={s.subjectId}>
                    {s.subjectName}
                  </option>
                ))}
                {!selectedExam?.schedules?.length &&
                  subjects.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
              </select>
            </label>
            <label>
              Obtained
              <input
                type="number"
                value={markForm.obtainedMarks}
                onChange={(e) => setMarkForm({ ...markForm, obtainedMarks: e.target.value })}
              />
            </label>
            <label>
              Max Marks
              <input
                type="number"
                value={markForm.maxMarks}
                onChange={(e) => setMarkForm({ ...markForm, maxMarks: e.target.value })}
              />
            </label>
            <label style={{ gridColumn: '1 / -1' }}>
              Subject remarks
              <input
                value={markForm.teacherRemarks}
                onChange={(e) => setMarkForm({ ...markForm, teacherRemarks: e.target.value })}
              />
            </label>
          </div>
          <div className="page-actions" style={{ marginTop: '1rem' }}>
            <button
              className="btn primary"
              onClick={saveMark}
              disabled={!markForm.studentId || !markForm.subjectId}
            >
              Save Marks
            </button>
          </div>

          <table className="table" style={{ marginTop: '1.25rem' }}>
            <thead>
              <tr>
                <th>Student</th>
                <th>Subject</th>
                <th>Marks</th>
                <th>%</th>
                <th>Grade</th>
                <th>GPA</th>
                <th>Remarks</th>
              </tr>
            </thead>
            <tbody>
              {marks.map((m) => (
                <tr key={m.id}>
                  <td>
                    {m.studentName}
                    <div className="muted">{m.studentCode}</div>
                  </td>
                  <td>{m.subjectName}</td>
                  <td>
                    {m.obtainedMarks}/{m.maxMarks}
                  </td>
                  <td>{moneyPct(m.percentage)}</td>
                  <td>
                    <strong>{m.grade}</strong>
                  </td>
                  <td>{m.gpa.toFixed(1)}</td>
                  <td>{m.teacherRemarks || '—'}</td>
                </tr>
              ))}
              {!marks.length && (
                <tr>
                  <td colSpan={7}>
                    <EmptyState message="No marks entered for this exam yet" />
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          <div className="panel-head" style={{ marginTop: '1.5rem' }}>
            <h2>Overall Teacher Remarks</h2>
          </div>
          <div className="grid-2">
            <label>
              Student
              <select
                value={remarkForm.studentId}
                onChange={(e) => setRemarkForm({ ...remarkForm, studentId: e.target.value })}
              >
                <option value="">Select</option>
                {examStudents.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.firstName} {s.lastName}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Remarks
              <input
                value={remarkForm.remarks}
                onChange={(e) => setRemarkForm({ ...remarkForm, remarks: e.target.value })}
              />
            </label>
          </div>
          <div className="page-actions" style={{ marginTop: '1rem' }}>
            <button
              className="btn"
              onClick={saveRemark}
              disabled={!remarkForm.studentId || !remarkForm.remarks}
            >
              Save Remark
            </button>
          </div>
        </section>
      )}

      {tab === 'reports' && (
        <>
          <section className="panel">
            <div className="panel-head">
              <h2>Progress Report / Report Card</h2>
              <select
                value={selectedExamId}
                onChange={(e) => {
                  setSelectedExamId(e.target.value);
                  setReportCard(null);
                }}
              >
                {exams.map((e) => (
                  <option key={e.id} value={e.id}>
                    {e.name} ({e.className})
                  </option>
                ))}
              </select>
            </div>
            <div className="grid-2">
              <label>
                Student
                <select
                  value={reportStudentId}
                  onChange={(e) => setReportStudentId(e.target.value)}
                >
                  <option value="">Select</option>
                  {examStudents.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.firstName} {s.lastName} — Roll {s.rollNumber}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <div className="page-actions" style={{ marginTop: '1rem' }}>
              <button className="btn primary" onClick={loadReport} disabled={!reportStudentId}>
                Generate Report Card
              </button>
            </div>

            {reportCard && (
              <div style={{ marginTop: '1.25rem' }}>
                <div className="stat-grid">
                  <div className="stat">
                    <span className="stat-label">Student</span>
                    <strong className="stat-value" style={{ fontSize: '1.1rem' }}>
                      {reportCard.student.firstName} {reportCard.student.lastName}
                    </strong>
                  </div>
                  <div className="stat">
                    <span className="stat-label">Percentage</span>
                    <strong className="stat-value">{moneyPct(reportCard.percentage)}</strong>
                  </div>
                  <div className="stat">
                    <span className="stat-label">GPA</span>
                    <strong className="stat-value">{reportCard.gpa}</strong>
                  </div>
                  <div className="stat">
                    <span className="stat-label">Grade</span>
                    <strong className="stat-value">{reportCard.grade}</strong>
                  </div>
                  <div className="stat">
                    <span className="stat-label">Class Position</span>
                    <strong className="stat-value">
                      {reportCard.position || '—'}/{reportCard.classSize}
                    </strong>
                  </div>
                  <div className="stat">
                    <span className="stat-label">Published</span>
                    <strong className="stat-value" style={{ fontSize: '1rem' }}>
                      {reportCard.published ? 'Yes' : 'No'}
                    </strong>
                  </div>
                </div>
                <table className="table">
                  <thead>
                    <tr>
                      <th>Subject</th>
                      <th>Marks</th>
                      <th>%</th>
                      <th>Grade</th>
                      <th>GPA</th>
                    </tr>
                  </thead>
                  <tbody>
                    {reportCard.subjects.map((s) => (
                      <tr key={s.id}>
                        <td>{s.subjectName}</td>
                        <td>
                          {s.obtainedMarks}/{s.maxMarks}
                        </td>
                        <td>{moneyPct(s.percentage)}</td>
                        <td>{s.grade}</td>
                        <td>{s.gpa.toFixed(1)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {reportCard.teacherRemarks && (
                  <p style={{ marginTop: '1rem' }}>
                    <strong>Teacher remarks:</strong> {reportCard.teacherRemarks}
                  </p>
                )}
              </div>
            )}
          </section>

          <section className="panel">
            <div className="panel-head">
              <h2>Class Position / Rank</h2>
            </div>
            <table className="table">
              <thead>
                <tr>
                  <th>Rank</th>
                  <th>Student</th>
                  <th>Roll</th>
                  <th>Marks</th>
                  <th>%</th>
                  <th>GPA</th>
                  <th>Grade</th>
                </tr>
              </thead>
              <tbody>
                {ranks.map((r) => (
                  <tr key={r.studentId}>
                    <td>
                      <strong>#{r.position}</strong>
                    </td>
                    <td>
                      {r.name}
                      <div className="muted">{r.studentCode}</div>
                    </td>
                    <td>{r.rollNumber}</td>
                    <td>
                      {r.totalObtained}/{r.totalMax}
                    </td>
                    <td>{moneyPct(r.percentage)}</td>
                    <td>{r.gpa}</td>
                    <td>{r.grade}</td>
                  </tr>
                ))}
                {!ranks.length && (
                  <tr>
                    <td colSpan={7}>
                      <EmptyState message="No ranked results yet" />
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </section>
        </>
      )}

      {tab === 'quizzes' && (
        <>
          <section className="panel">
            <div className="panel-head">
              <h2>Create Online Quiz</h2>
            </div>
            <div className="grid-2">
              <label>
                Title
                <input
                  value={quizForm.title}
                  onChange={(e) => setQuizForm({ ...quizForm, title: e.target.value })}
                />
              </label>
              <label>
                Duration (min)
                <input
                  type="number"
                  value={quizForm.durationMinutes}
                  onChange={(e) =>
                    setQuizForm({ ...quizForm, durationMinutes: e.target.value })
                  }
                />
              </label>
              <label>
                Subject
                <select
                  value={quizForm.subjectId}
                  onChange={(e) => setQuizForm({ ...quizForm, subjectId: e.target.value })}
                >
                  <option value="">Select</option>
                  {subjects.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Class
                <select
                  value={quizForm.classId}
                  onChange={(e) => setQuizForm({ ...quizForm, classId: e.target.value })}
                >
                  <option value="">Select</option>
                  {classes.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </label>
              <label style={{ gridColumn: '1 / -1' }}>
                Questions (multi-select)
                <select
                  multiple
                  value={quizForm.questionIds}
                  onChange={(e) =>
                    setQuizForm({
                      ...quizForm,
                      questionIds: Array.from(e.target.selectedOptions).map((o) => o.value),
                    })
                  }
                  style={{ minHeight: 100 }}
                >
                  {questions
                    .filter((q) => !quizForm.subjectId || q.subjectId === quizForm.subjectId)
                    .map((q) => (
                      <option key={q.id} value={q.id}>
                        [{q.subjectName}] {q.question}
                      </option>
                    ))}
                </select>
              </label>
            </div>
            <div className="page-actions" style={{ marginTop: '1rem' }}>
              <button
                className="btn primary"
                onClick={createQuiz}
                disabled={!quizForm.title || !quizForm.subjectId || !quizForm.classId}
              >
                Create Quiz
              </button>
            </div>
          </section>

          <section className="panel">
            <div className="panel-head">
              <h2>Quizzes</h2>
            </div>
            <table className="table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Class / Subject</th>
                  <th>Questions</th>
                  <th>Duration</th>
                  <th>Status</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {quizzes.map((q) => (
                  <tr key={q.id}>
                    <td>{q.title}</td>
                    <td>
                      {q.className} · {q.subjectName}
                    </td>
                    <td>{q.questionCount}</td>
                    <td>{q.durationMinutes} min</td>
                    <td>
                      <StatusBadge status={q.status} />
                    </td>
                    <td>
                      {q.status === 'draft' && (
                        <button className="btn" onClick={() => publishQuiz(q.id)}>
                          Publish
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section className="panel">
            <div className="panel-head">
              <h2>Take Quiz (demo attempt)</h2>
            </div>
            <div className="grid-2">
              <label>
                Quiz
                <select
                  value={attemptForm.quizId}
                  onChange={(e) =>
                    setAttemptForm({ quizId: e.target.value, studentId: '', answers: {} })
                  }
                >
                  <option value="">Select published quiz</option>
                  {quizzes
                    .filter((q) => q.status === 'published')
                    .map((q) => (
                      <option key={q.id} value={q.id}>
                        {q.title}
                      </option>
                    ))}
                </select>
              </label>
              <label>
                Student
                <select
                  value={attemptForm.studentId}
                  onChange={(e) =>
                    setAttemptForm({ ...attemptForm, studentId: e.target.value })
                  }
                >
                  <option value="">Select</option>
                  {students
                    .filter((s) => !attemptQuiz || s.classId === attemptQuiz.classId)
                    .map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.firstName} {s.lastName}
                      </option>
                    ))}
                </select>
              </label>
            </div>
            {attemptQuiz?.questions?.map((q) => (
              <div key={q.id} style={{ marginTop: '1rem' }}>
                <p>
                  <strong>{q.question}</strong>
                </p>
                <div className="filters">
                  {q.options.map((opt, idx) => (
                    <button
                      key={idx}
                      type="button"
                      className={
                        attemptForm.answers[q.id] === idx ? 'chip active' : 'chip'
                      }
                      onClick={() =>
                        setAttemptForm({
                          ...attemptForm,
                          answers: { ...attemptForm.answers, [q.id]: idx },
                        })
                      }
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            ))}
            {attemptQuiz && (
              <div className="page-actions" style={{ marginTop: '1rem' }}>
                <button
                  className="btn primary"
                  onClick={submitAttempt}
                  disabled={!attemptForm.studentId}
                >
                  Submit Attempt
                </button>
              </div>
            )}
          </section>
        </>
      )}

      {tab === 'questions' && (
        <>
          <section className="panel">
            <div className="panel-head">
              <h2>Add MCQ to Question Bank</h2>
            </div>
            <div className="grid-2">
              <label>
                Subject
                <select
                  value={questionForm.subjectId}
                  onChange={(e) =>
                    setQuestionForm({ ...questionForm, subjectId: e.target.value })
                  }
                >
                  <option value="">Select</option>
                  {subjects.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Difficulty
                <select
                  value={questionForm.difficulty}
                  onChange={(e) =>
                    setQuestionForm({ ...questionForm, difficulty: e.target.value })
                  }
                >
                  <option value="easy">Easy</option>
                  <option value="medium">Medium</option>
                  <option value="hard">Hard</option>
                </select>
              </label>
              <label style={{ gridColumn: '1 / -1' }}>
                Question
                <input
                  value={questionForm.question}
                  onChange={(e) =>
                    setQuestionForm({ ...questionForm, question: e.target.value })
                  }
                />
              </label>
              {questionForm.options.map((opt, idx) => (
                <label key={idx}>
                  Option {idx + 1}
                  <input
                    value={opt}
                    onChange={(e) => {
                      const options = [...questionForm.options];
                      options[idx] = e.target.value;
                      setQuestionForm({ ...questionForm, options });
                    }}
                  />
                </label>
              ))}
              <label>
                Correct option
                <select
                  value={questionForm.correctAnswer}
                  onChange={(e) =>
                    setQuestionForm({
                      ...questionForm,
                      correctAnswer: Number(e.target.value),
                    })
                  }
                >
                  {questionForm.options.map((_, idx) => (
                    <option key={idx} value={idx}>
                      Option {idx + 1}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Marks
                <input
                  type="number"
                  value={questionForm.marks}
                  onChange={(e) =>
                    setQuestionForm({ ...questionForm, marks: e.target.value })
                  }
                />
              </label>
            </div>
            <div className="page-actions" style={{ marginTop: '1rem' }}>
              <button
                className="btn primary"
                onClick={createQuestion}
                disabled={!questionForm.question || !questionForm.subjectId}
              >
                Add Question
              </button>
            </div>
          </section>

          <section className="panel">
            <div className="panel-head">
              <h2>Question Bank</h2>
            </div>
            <table className="table">
              <thead>
                <tr>
                  <th>Subject</th>
                  <th>Question</th>
                  <th>Type</th>
                  <th>Difficulty</th>
                  <th>Marks</th>
                </tr>
              </thead>
              <tbody>
                {questions.map((q) => (
                  <tr key={q.id}>
                    <td>{q.subjectName}</td>
                    <td>
                      {q.question}
                      <div className="muted">
                        {q.options.map((o, i) => (
                          <span key={i}>
                            {i === q.correctAnswer ? `✓ ${o}` : o}
                            {i < q.options.length - 1 ? ' · ' : ''}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td>{q.type.toUpperCase()}</td>
                    <td>{q.difficulty}</td>
                    <td>{q.marks}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </>
      )}

      {tab === 'assignments' && (
        <>
          <section className="panel">
            <div className="panel-head">
              <h2>Create Assignment / Project</h2>
            </div>
            <div className="grid-2">
              <label>
                Title
                <input
                  value={assignmentForm.title}
                  onChange={(e) =>
                    setAssignmentForm({ ...assignmentForm, title: e.target.value })
                  }
                />
              </label>
              <label>
                Max Marks
                <input
                  type="number"
                  value={assignmentForm.maxMarks}
                  onChange={(e) =>
                    setAssignmentForm({ ...assignmentForm, maxMarks: e.target.value })
                  }
                />
              </label>
              <label>
                Subject
                <select
                  value={assignmentForm.subjectId}
                  onChange={(e) =>
                    setAssignmentForm({ ...assignmentForm, subjectId: e.target.value })
                  }
                >
                  <option value="">Select</option>
                  {subjects.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Class
                <select
                  value={assignmentForm.classId}
                  onChange={(e) =>
                    setAssignmentForm({ ...assignmentForm, classId: e.target.value })
                  }
                >
                  <option value="">Select</option>
                  {classes.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Due Date
                <input
                  type="date"
                  value={assignmentForm.dueDate}
                  onChange={(e) =>
                    setAssignmentForm({ ...assignmentForm, dueDate: e.target.value })
                  }
                />
              </label>
            </div>
            <div className="page-actions" style={{ marginTop: '1rem' }}>
              <button
                className="btn primary"
                onClick={createAssignment}
                disabled={
                  !assignmentForm.title ||
                  !assignmentForm.subjectId ||
                  !assignmentForm.classId
                }
              >
                Create Assignment
              </button>
            </div>
          </section>

          <section className="panel">
            <div className="panel-head">
              <h2>Assignments</h2>
              <select
                value={selectedAssignmentId}
                onChange={(e) => setSelectedAssignmentId(e.target.value)}
              >
                {assignments.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.title}
                  </option>
                ))}
              </select>
            </div>
            <table className="table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Class / Subject</th>
                  <th>Due</th>
                  <th>Max</th>
                  <th>Marked</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {assignments.map((a) => (
                  <tr key={a.id}>
                    <td>{a.title}</td>
                    <td>
                      {a.className} · {a.subjectName}
                    </td>
                    <td>{a.dueDate || '—'}</td>
                    <td>{a.maxMarks}</td>
                    <td>{a.marksCount}</td>
                    <td>
                      <StatusBadge status={a.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="panel-head" style={{ marginTop: '1.25rem' }}>
              <h2>Enter Assignment Marks</h2>
            </div>
            <div className="grid-2">
              <label>
                Student
                <select
                  value={asnMarkForm.studentId}
                  onChange={(e) =>
                    setAsnMarkForm({ ...asnMarkForm, studentId: e.target.value })
                  }
                >
                  <option value="">Select</option>
                  {students
                    .filter(
                      (s) =>
                        s.classId ===
                        assignments.find((a) => a.id === selectedAssignmentId)?.classId
                    )
                    .map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.firstName} {s.lastName}
                      </option>
                    ))}
                </select>
              </label>
              <label>
                Marks
                <input
                  type="number"
                  value={asnMarkForm.obtainedMarks}
                  onChange={(e) =>
                    setAsnMarkForm({ ...asnMarkForm, obtainedMarks: e.target.value })
                  }
                />
              </label>
              <label style={{ gridColumn: '1 / -1' }}>
                Remarks
                <input
                  value={asnMarkForm.remarks}
                  onChange={(e) =>
                    setAsnMarkForm({ ...asnMarkForm, remarks: e.target.value })
                  }
                />
              </label>
            </div>
            <div className="page-actions" style={{ marginTop: '1rem' }}>
              <button
                className="btn primary"
                onClick={saveAsnMark}
                disabled={!asnMarkForm.studentId || asnMarkForm.obtainedMarks === ''}
              >
                Save Marks
              </button>
            </div>
            <table className="table" style={{ marginTop: '1rem' }}>
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Marks</th>
                  <th>%</th>
                  <th>Remarks</th>
                </tr>
              </thead>
              <tbody>
                {assignmentMarks.map((m) => (
                  <tr key={m.id}>
                    <td>
                      {m.studentName}
                      <div className="muted">{m.studentCode}</div>
                    </td>
                    <td>
                      {m.obtainedMarks}/{m.maxMarks}
                    </td>
                    <td>{moneyPct(m.percentage)}</td>
                    <td>{m.remarks || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </>
      )}
    </div>
  );
}
