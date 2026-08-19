import { useEffect, useState } from 'react';
import { api } from '../api/client';
import { EmptyState, ErrorState, Loading, PageHeader, StatusBadge } from '../components/ui';

const TABS = [
  ['overview', 'Overview'],
  ['structure', 'Fee Structure'],
  ['invoices', 'Invoices & Payments'],
  ['scholarships', 'Discounts'],
  ['reminders', 'Reminders'],
  ['refunds', 'Refunds'],
  ['expenses', 'Expenses'],
  ['reports', 'Reports'],
];

function pkr(n) {
  return `PKR ${Number(n || 0).toLocaleString()}`;
}

export default function Finance() {
  const [tab, setTab] = useState('overview');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const [structures, setStructures] = useState([]);
  const [invoices, setInvoices] = useState([]);
  const [payments, setPayments] = useState([]);
  const [scholarships, setScholarships] = useState([]);
  const [refunds, setRefunds] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [reminders, setReminders] = useState([]);
  const [report, setReport] = useState(null);
  const [students, setStudents] = useState([]);
  const [classes, setClasses] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [installments, setInstallments] = useState([]);
  const [selectedInvoiceId, setSelectedInvoiceId] = useState('');

  const [structureForm, setStructureForm] = useState({
    classId: '',
    sessionId: '',
    monthlyFee: '',
    annualFee: '',
    admissionFee: '',
    lateFeePerDay: 50,
    lateFeeCap: 1500,
  });
  const [invoiceForm, setInvoiceForm] = useState({
    studentId: '',
    type: 'monthly',
    period: '',
    dueDate: '',
    baseAmount: '',
  });
  const [payForm, setPayForm] = useState({
    invoiceId: '',
    amount: '',
    method: 'online',
    note: '',
    installmentId: '',
  });
  const [scholarshipForm, setScholarshipForm] = useState({
    studentId: '',
    type: 'merit',
    discountType: 'percent',
    value: '',
    reason: '',
  });
  const [refundForm, setRefundForm] = useState({
    paymentId: '',
    amount: '',
    reason: '',
  });
  const [expenseForm, setExpenseForm] = useState({
    category: 'Supplies',
    amount: '',
    date: '',
    description: '',
    paymentMethod: 'cash',
  });
  const [installmentForm, setInstallmentForm] = useState({
    amount: '',
    dueDate: '',
  });
  const [invoiceFilter, setInvoiceFilter] = useState('outstanding');

  const load = async () => {
    setLoading(true);
    try {
      const [fs, inv, pay, sch, ref, exp, rem, rep, stu, cls, ses] = await Promise.all([
        api.getFeeStructures(),
        api.getInvoices({ status: invoiceFilter === 'all' ? '' : invoiceFilter }),
        api.getPayments(),
        api.getScholarships(),
        api.getRefunds(),
        api.getExpenses(),
        api.getReminders(),
        api.getFinanceReport(),
        api.getStudents({ status: 'active' }),
        api.getClasses(),
        api.getSessions(),
      ]);
      setStructures(fs);
      setInvoices(inv);
      setPayments(pay);
      setScholarships(sch);
      setRefunds(ref);
      setExpenses(exp);
      setReminders(rem);
      setReport(rep);
      setStudents(stu);
      setClasses(cls);
      setSessions(ses);
      if (!structureForm.classId && cls[0]) {
        setStructureForm((f) => ({
          ...f,
          classId: cls[0].id,
          sessionId: ses.find((s) => s.isCurrent)?.id || ses[0]?.id || '',
        }));
      }
      if (!selectedInvoiceId && inv[0]) setSelectedInvoiceId(inv[0].id);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [invoiceFilter]);

  useEffect(() => {
    if (!selectedInvoiceId) {
      setInstallments([]);
      return;
    }
    api
      .getInstallments(selectedInvoiceId)
      .then(setInstallments)
      .catch(() => setInstallments([]));
  }, [selectedInvoiceId]);

  const run = async (fn, successMsg) => {
    setError('');
    setMessage('');
    try {
      await fn();
      if (successMsg) setMessage(successMsg);
      await load();
      if (selectedInvoiceId) {
        setInstallments(await api.getInstallments(selectedInvoiceId));
      }
    } catch (e) {
      setError(e.message);
    }
  };

  if (loading && !report) return <Loading />;

  const summary = report?.summary || {};

  return (
    <div>
      <PageHeader
        title="Finance & Accounting"
        subtitle="Fee structures, invoices, online payments, scholarships, expenses, and reports"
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

      {tab === 'overview' && (
        <>
          <div className="stat-grid">
            <div className="stat">
              <span className="stat-label">Fees Collected</span>
              <strong className="stat-value" style={{ fontSize: '1.2rem' }}>
                {pkr(summary.feesCollected)}
              </strong>
            </div>
            <div className="stat">
              <span className="stat-label">Outstanding</span>
              <strong className="stat-value" style={{ fontSize: '1.2rem' }}>
                {pkr(summary.outstandingFees)}
              </strong>
            </div>
            <div className="stat">
              <span className="stat-label">Overdue Invoices</span>
              <strong className="stat-value">{summary.overdueInvoices || 0}</strong>
            </div>
            <div className="stat">
              <span className="stat-label">Net Income</span>
              <strong className="stat-value" style={{ fontSize: '1.2rem' }}>
                {pkr(summary.netIncome)}
              </strong>
            </div>
            <div className="stat">
              <span className="stat-label">Expenses</span>
              <strong className="stat-value" style={{ fontSize: '1.2rem' }}>
                {pkr(summary.totalExpenses)}
              </strong>
            </div>
            <div className="stat">
              <span className="stat-label">Net Balance</span>
              <strong className="stat-value" style={{ fontSize: '1.2rem' }}>
                {pkr(summary.netBalance)}
              </strong>
            </div>
          </div>

          <div className="split">
            <section className="panel">
              <div className="panel-head">
                <h2>Recent Payments</h2>
              </div>
              <table className="table">
                <thead>
                  <tr>
                    <th>Receipt</th>
                    <th>Student</th>
                    <th>Amount</th>
                    <th>Method</th>
                  </tr>
                </thead>
                <tbody>
                  {(report?.recentPayments || []).map((p) => (
                    <tr key={p.id}>
                      <td>{p.receiptNumber}</td>
                      <td>{p.studentName}</td>
                      <td>{pkr(p.amount)}</td>
                      <td>{p.method}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
            <section className="panel">
              <div className="panel-head">
                <h2>Outstanding Fees</h2>
              </div>
              <table className="table">
                <thead>
                  <tr>
                    <th>Invoice</th>
                    <th>Student</th>
                    <th>Due</th>
                    <th>Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {(report?.outstandingInvoices || []).map((i) => (
                    <tr key={i.id}>
                      <td>{i.invoiceNumber}</td>
                      <td>{i.studentName}</td>
                      <td>{i.dueDate}</td>
                      <td>{pkr(i.outstanding)}</td>
                    </tr>
                  ))}
                  {!report?.outstandingInvoices?.length && (
                    <tr>
                      <td colSpan={4}>
                        <EmptyState message="No outstanding fees" />
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </section>
          </div>
        </>
      )}

      {tab === 'structure' && (
        <>
          <section className="panel">
            <div className="panel-head">
              <h2>Define Fee Structure</h2>
            </div>
            <div className="grid-2">
              <label>
                Class
                <select
                  value={structureForm.classId}
                  onChange={(e) =>
                    setStructureForm({ ...structureForm, classId: e.target.value })
                  }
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
                  value={structureForm.sessionId}
                  onChange={(e) =>
                    setStructureForm({ ...structureForm, sessionId: e.target.value })
                  }
                >
                  {sessions.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Monthly Fee
                <input
                  type="number"
                  value={structureForm.monthlyFee}
                  onChange={(e) =>
                    setStructureForm({ ...structureForm, monthlyFee: e.target.value })
                  }
                />
              </label>
              <label>
                Annual Fee
                <input
                  type="number"
                  value={structureForm.annualFee}
                  onChange={(e) =>
                    setStructureForm({ ...structureForm, annualFee: e.target.value })
                  }
                />
              </label>
              <label>
                Admission Fee
                <input
                  type="number"
                  value={structureForm.admissionFee}
                  onChange={(e) =>
                    setStructureForm({ ...structureForm, admissionFee: e.target.value })
                  }
                />
              </label>
              <label>
                Late Fee / Day
                <input
                  type="number"
                  value={structureForm.lateFeePerDay}
                  onChange={(e) =>
                    setStructureForm({ ...structureForm, lateFeePerDay: e.target.value })
                  }
                />
              </label>
              <label>
                Late Fee Cap
                <input
                  type="number"
                  value={structureForm.lateFeeCap}
                  onChange={(e) =>
                    setStructureForm({ ...structureForm, lateFeeCap: e.target.value })
                  }
                />
              </label>
            </div>
            <div className="page-actions" style={{ marginTop: '1rem' }}>
              <button
                className="btn primary"
                onClick={() =>
                  run(
                    () =>
                      api.createFeeStructure({
                        ...structureForm,
                        monthlyFee: Number(structureForm.monthlyFee),
                        annualFee: Number(structureForm.annualFee),
                        admissionFee: Number(structureForm.admissionFee),
                        lateFeePerDay: Number(structureForm.lateFeePerDay),
                        lateFeeCap: Number(structureForm.lateFeeCap),
                      }),
                    'Fee structure saved'
                  )
                }
              >
                Save Structure
              </button>
            </div>
          </section>

          <section className="panel">
            <div className="panel-head">
              <h2>Class Fee Structures</h2>
            </div>
            <table className="table">
              <thead>
                <tr>
                  <th>Class</th>
                  <th>Session</th>
                  <th>Monthly</th>
                  <th>Annual</th>
                  <th>Admission</th>
                  <th>Late Fee</th>
                  <th>Other</th>
                </tr>
              </thead>
              <tbody>
                {structures.map((fs) => (
                  <tr key={fs.id}>
                    <td>{fs.className}</td>
                    <td>{fs.sessionName}</td>
                    <td>{pkr(fs.monthlyFee)}</td>
                    <td>{pkr(fs.annualFee)}</td>
                    <td>{pkr(fs.admissionFee)}</td>
                    <td>
                      {pkr(fs.lateFeePerDay)}/day (cap {pkr(fs.lateFeeCap)})
                    </td>
                    <td>
                      {(fs.otherFees || [])
                        .map((o) => `${o.name}: ${pkr(o.amount)}`)
                        .join(', ') || '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </>
      )}

      {tab === 'invoices' && (
        <>
          <section className="panel">
            <div className="panel-head">
              <h2>Generate Invoice</h2>
            </div>
            <div className="grid-2">
              <label>
                Student
                <select
                  value={invoiceForm.studentId}
                  onChange={(e) =>
                    setInvoiceForm({ ...invoiceForm, studentId: e.target.value })
                  }
                >
                  <option value="">Select</option>
                  {students.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.firstName} {s.lastName} ({s.className})
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Type
                <select
                  value={invoiceForm.type}
                  onChange={(e) => setInvoiceForm({ ...invoiceForm, type: e.target.value })}
                >
                  <option value="monthly">Monthly Fee</option>
                  <option value="annual">Annual Fee</option>
                  <option value="admission">Admission Fee</option>
                </select>
              </label>
              <label>
                Period
                <input
                  value={invoiceForm.period}
                  placeholder="2025-03 or 2024-2025"
                  onChange={(e) => setInvoiceForm({ ...invoiceForm, period: e.target.value })}
                />
              </label>
              <label>
                Due Date
                <input
                  type="date"
                  value={invoiceForm.dueDate}
                  onChange={(e) => setInvoiceForm({ ...invoiceForm, dueDate: e.target.value })}
                />
              </label>
              <label>
                Base Amount (optional override)
                <input
                  type="number"
                  value={invoiceForm.baseAmount}
                  onChange={(e) =>
                    setInvoiceForm({ ...invoiceForm, baseAmount: e.target.value })
                  }
                />
              </label>
            </div>
            <p className="muted" style={{ marginTop: '0.5rem' }}>
              Scholarships/discounts and late fees are applied automatically from fee structure.
            </p>
            <div className="page-actions" style={{ marginTop: '1rem' }}>
              <button
                className="btn primary"
                disabled={!invoiceForm.studentId}
                onClick={() =>
                  run(async () => {
                    await api.createInvoice({
                      ...invoiceForm,
                      baseAmount: invoiceForm.baseAmount
                        ? Number(invoiceForm.baseAmount)
                        : undefined,
                    });
                    setInvoiceForm({
                      studentId: '',
                      type: 'monthly',
                      period: '',
                      dueDate: '',
                      baseAmount: '',
                    });
                  }, 'Invoice created')
                }
              >
                Create Invoice
              </button>
            </div>
          </section>

          <section className="panel">
            <div className="panel-head">
              <h2>Invoices</h2>
              <div className="filters">
                {[
                  ['outstanding', 'Outstanding'],
                  ['all', 'All'],
                  ['paid', 'Paid'],
                  ['overdue', 'Overdue'],
                  ['pending', 'Pending'],
                ].map(([key, label]) => (
                  <button
                    key={key}
                    className={invoiceFilter === key ? 'chip active' : 'chip'}
                    onClick={() => setInvoiceFilter(key)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <table className="table">
              <thead>
                <tr>
                  <th>Invoice</th>
                  <th>Student</th>
                  <th>Type / Period</th>
                  <th>Total</th>
                  <th>Paid</th>
                  <th>Balance</th>
                  <th>Late Fee</th>
                  <th>Status</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {invoices.map((inv) => (
                  <tr key={inv.id}>
                    <td>
                      <button
                        className="linkish"
                        style={{
                          background: 'none',
                          border: 'none',
                          color: 'var(--brand)',
                          cursor: 'pointer',
                          padding: 0,
                          font: 'inherit',
                        }}
                        onClick={() => {
                          setSelectedInvoiceId(inv.id);
                          setPayForm({
                            ...payForm,
                            invoiceId: inv.id,
                            amount: String(inv.outstanding),
                          });
                        }}
                      >
                        {inv.invoiceNumber}
                      </button>
                    </td>
                    <td>
                      {inv.studentName}
                      <div className="muted">{inv.className}</div>
                    </td>
                    <td>
                      {inv.type} · {inv.period}
                    </td>
                    <td>{pkr(inv.totalAmount)}</td>
                    <td>{pkr(inv.paidAmount)}</td>
                    <td>{pkr(inv.outstanding)}</td>
                    <td>{pkr(inv.lateFee)}</td>
                    <td>
                      <StatusBadge status={inv.status} />
                    </td>
                    <td>
                      {inv.outstanding > 0 && (
                        <button
                          className="btn"
                          onClick={() =>
                            run(
                              () => api.remindInvoice(inv.id, { channel: 'email' }),
                              'Fee reminder sent'
                            )
                          }
                        >
                          Remind
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
                {!invoices.length && (
                  <tr>
                    <td colSpan={9}>
                      <EmptyState message="No invoices for this filter" />
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </section>

          <section className="panel">
            <div className="panel-head">
              <h2>Record Online Payment / Receipt</h2>
            </div>
            <div className="grid-2">
              <label>
                Invoice
                <select
                  value={payForm.invoiceId}
                  onChange={(e) => {
                    const inv = invoices.find((i) => i.id === e.target.value);
                    setPayForm({
                      ...payForm,
                      invoiceId: e.target.value,
                      amount: inv ? String(inv.outstanding) : '',
                    });
                    setSelectedInvoiceId(e.target.value);
                  }}
                >
                  <option value="">Select</option>
                  {invoices
                    .filter((i) => i.outstanding > 0)
                    .map((i) => (
                      <option key={i.id} value={i.id}>
                        {i.invoiceNumber} — {i.studentName} ({pkr(i.outstanding)})
                      </option>
                    ))}
                </select>
              </label>
              <label>
                Amount
                <input
                  type="number"
                  value={payForm.amount}
                  onChange={(e) => setPayForm({ ...payForm, amount: e.target.value })}
                />
              </label>
              <label>
                Method
                <select
                  value={payForm.method}
                  onChange={(e) => setPayForm({ ...payForm, method: e.target.value })}
                >
                  <option value="online">Online Payment</option>
                  <option value="bank_transfer">Bank Transfer</option>
                  <option value="cash">Cash</option>
                  <option value="card">Card</option>
                </select>
              </label>
              <label>
                Note
                <input
                  value={payForm.note}
                  onChange={(e) => setPayForm({ ...payForm, note: e.target.value })}
                />
              </label>
              {installments.length > 0 && (
                <label>
                  Installment (optional)
                  <select
                    value={payForm.installmentId}
                    onChange={(e) =>
                      setPayForm({ ...payForm, installmentId: e.target.value })
                    }
                  >
                    <option value="">None</option>
                    {installments
                      .filter((i) => i.status === 'pending')
                      .map((i) => (
                        <option key={i.id} value={i.id}>
                          #{i.number} — {pkr(i.amount)} due {i.dueDate}
                        </option>
                      ))}
                  </select>
                </label>
              )}
            </div>
            <div className="page-actions" style={{ marginTop: '1rem' }}>
              <button
                className="btn primary"
                disabled={!payForm.invoiceId || !payForm.amount}
                onClick={() =>
                  run(async () => {
                    const res = await api.payInvoice(payForm.invoiceId, {
                      amount: Number(payForm.amount),
                      method: payForm.method,
                      note: payForm.note,
                      installmentId: payForm.installmentId || undefined,
                    });
                    setMessage(
                      `Payment recorded — Receipt ${res.payment.receiptNumber}`
                    );
                    setPayForm({
                      invoiceId: '',
                      amount: '',
                      method: 'online',
                      note: '',
                      installmentId: '',
                    });
                  }, '')
                }
              >
                Process Payment
              </button>
            </div>
          </section>

          <section className="panel">
            <div className="panel-head">
              <h2>Installments</h2>
              <select
                value={selectedInvoiceId}
                onChange={(e) => setSelectedInvoiceId(e.target.value)}
              >
                <option value="">Select invoice</option>
                {invoices.map((i) => (
                  <option key={i.id} value={i.id}>
                    {i.invoiceNumber} — {i.studentName}
                  </option>
                ))}
              </select>
            </div>
            {selectedInvoiceId && (
              <>
                <div className="grid-2">
                  <label>
                    Amount
                    <input
                      type="number"
                      value={installmentForm.amount}
                      onChange={(e) =>
                        setInstallmentForm({ ...installmentForm, amount: e.target.value })
                      }
                    />
                  </label>
                  <label>
                    Due Date
                    <input
                      type="date"
                      value={installmentForm.dueDate}
                      onChange={(e) =>
                        setInstallmentForm({ ...installmentForm, dueDate: e.target.value })
                      }
                    />
                  </label>
                </div>
                <div className="page-actions" style={{ marginTop: '1rem' }}>
                  <button
                    className="btn"
                    disabled={!installmentForm.amount || !installmentForm.dueDate}
                    onClick={() =>
                      run(async () => {
                        await api.addInstallment(selectedInvoiceId, {
                          amount: Number(installmentForm.amount),
                          dueDate: installmentForm.dueDate,
                        });
                        setInstallmentForm({ amount: '', dueDate: '' });
                      }, 'Installment added')
                    }
                  >
                    Add Installment
                  </button>
                </div>
                <table className="table" style={{ marginTop: '1rem' }}>
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Amount</th>
                      <th>Due</th>
                      <th>Status</th>
                      <th>Paid At</th>
                    </tr>
                  </thead>
                  <tbody>
                    {installments.map((i) => (
                      <tr key={i.id}>
                        <td>{i.number}</td>
                        <td>{pkr(i.amount)}</td>
                        <td>{i.dueDate}</td>
                        <td>
                          <StatusBadge status={i.status} />
                        </td>
                        <td>{i.paidAt ? new Date(i.paidAt).toLocaleString() : '—'}</td>
                      </tr>
                    ))}
                    {!installments.length && (
                      <tr>
                        <td colSpan={5}>
                          <EmptyState message="No installments for this invoice" />
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </>
            )}
          </section>

          <section className="panel">
            <div className="panel-head">
              <h2>Payment History & Receipts</h2>
            </div>
            <table className="table">
              <thead>
                <tr>
                  <th>Receipt</th>
                  <th>Invoice</th>
                  <th>Student</th>
                  <th>Amount</th>
                  <th>Method</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {payments.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <strong>{p.receiptNumber}</strong>
                    </td>
                    <td>{p.invoiceNumber}</td>
                    <td>{p.studentName}</td>
                    <td>{pkr(p.amount)}</td>
                    <td>{p.method}</td>
                    <td>{new Date(p.paidAt).toLocaleString()}</td>
                    <td>
                      <StatusBadge status={p.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </>
      )}

      {tab === 'scholarships' && (
        <>
          <section className="panel">
            <div className="panel-head">
              <h2>Add Discount / Scholarship</h2>
            </div>
            <div className="grid-2">
              <label>
                Student
                <select
                  value={scholarshipForm.studentId}
                  onChange={(e) =>
                    setScholarshipForm({ ...scholarshipForm, studentId: e.target.value })
                  }
                >
                  <option value="">Select</option>
                  {students.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.firstName} {s.lastName}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Type
                <select
                  value={scholarshipForm.type}
                  onChange={(e) =>
                    setScholarshipForm({ ...scholarshipForm, type: e.target.value })
                  }
                >
                  <option value="merit">Merit</option>
                  <option value="need">Need-based</option>
                  <option value="sibling">Sibling discount</option>
                  <option value="staff">Staff child</option>
                </select>
              </label>
              <label>
                Discount Type
                <select
                  value={scholarshipForm.discountType}
                  onChange={(e) =>
                    setScholarshipForm({ ...scholarshipForm, discountType: e.target.value })
                  }
                >
                  <option value="percent">Percentage</option>
                  <option value="fixed">Fixed amount</option>
                </select>
              </label>
              <label>
                Value
                <input
                  type="number"
                  value={scholarshipForm.value}
                  onChange={(e) =>
                    setScholarshipForm({ ...scholarshipForm, value: e.target.value })
                  }
                />
              </label>
              <label style={{ gridColumn: '1 / -1' }}>
                Reason
                <input
                  value={scholarshipForm.reason}
                  onChange={(e) =>
                    setScholarshipForm({ ...scholarshipForm, reason: e.target.value })
                  }
                />
              </label>
            </div>
            <div className="page-actions" style={{ marginTop: '1rem' }}>
              <button
                className="btn primary"
                disabled={!scholarshipForm.studentId || !scholarshipForm.value}
                onClick={() =>
                  run(
                    () =>
                      api.createScholarship({
                        ...scholarshipForm,
                        value: Number(scholarshipForm.value),
                      }),
                    'Scholarship / discount added'
                  )
                }
              >
                Save
              </button>
            </div>
          </section>

          <section className="panel">
            <div className="panel-head">
              <h2>Active Scholarships</h2>
            </div>
            <table className="table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Type</th>
                  <th>Discount</th>
                  <th>Reason</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {scholarships.map((s) => (
                  <tr key={s.id}>
                    <td>
                      {s.studentName}
                      <div className="muted">{s.studentCode}</div>
                    </td>
                    <td>{s.type}</td>
                    <td>
                      {s.discountType === 'percent' ? `${s.value}%` : pkr(s.value)}
                    </td>
                    <td>{s.reason}</td>
                    <td>
                      <StatusBadge status={s.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </>
      )}

      {tab === 'reminders' && (
        <section className="panel">
          <div className="panel-head">
            <h2>Fee Reminders</h2>
          </div>
          <table className="table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Invoice</th>
                <th>Channel</th>
                <th>Message</th>
                <th>Sent</th>
              </tr>
            </thead>
            <tbody>
              {reminders.map((r) => (
                <tr key={r.id}>
                  <td>{r.studentName}</td>
                  <td>{r.invoiceNumber}</td>
                  <td>{r.channel}</td>
                  <td>{r.message}</td>
                  <td>{new Date(r.sentAt).toLocaleString()}</td>
                </tr>
              ))}
              {!reminders.length && (
                <tr>
                  <td colSpan={5}>
                    <EmptyState message="No reminders sent yet" />
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </section>
      )}

      {tab === 'refunds' && (
        <>
          <section className="panel">
            <div className="panel-head">
              <h2>Process Refund</h2>
            </div>
            <div className="grid-2">
              <label>
                Payment / Receipt
                <select
                  value={refundForm.paymentId}
                  onChange={(e) => setRefundForm({ ...refundForm, paymentId: e.target.value })}
                >
                  <option value="">Select</option>
                  {payments.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.receiptNumber} — {p.studentName} ({pkr(p.amount)})
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Amount
                <input
                  type="number"
                  value={refundForm.amount}
                  onChange={(e) => setRefundForm({ ...refundForm, amount: e.target.value })}
                />
              </label>
              <label style={{ gridColumn: '1 / -1' }}>
                Reason
                <input
                  value={refundForm.reason}
                  onChange={(e) => setRefundForm({ ...refundForm, reason: e.target.value })}
                />
              </label>
            </div>
            <div className="page-actions" style={{ marginTop: '1rem' }}>
              <button
                className="btn primary"
                disabled={!refundForm.paymentId || !refundForm.amount}
                onClick={() =>
                  run(
                    () =>
                      api.createRefund({
                        ...refundForm,
                        amount: Number(refundForm.amount),
                      }),
                    'Refund processed'
                  )
                }
              >
                Process Refund
              </button>
            </div>
          </section>

          <section className="panel">
            <div className="panel-head">
              <h2>Refund History</h2>
            </div>
            <table className="table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Receipt</th>
                  <th>Amount</th>
                  <th>Reason</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {refunds.map((r) => (
                  <tr key={r.id}>
                    <td>{r.studentName}</td>
                    <td>{r.receiptNumber}</td>
                    <td>{pkr(r.amount)}</td>
                    <td>{r.reason}</td>
                    <td>
                      <StatusBadge status={r.status} />
                    </td>
                    <td>{new Date(r.processedAt).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </>
      )}

      {tab === 'expenses' && (
        <>
          <section className="panel">
            <div className="panel-head">
              <h2>Record Expense</h2>
            </div>
            <div className="grid-2">
              <label>
                Category
                <select
                  value={expenseForm.category}
                  onChange={(e) =>
                    setExpenseForm({ ...expenseForm, category: e.target.value })
                  }
                >
                  <option>Utilities</option>
                  <option>Salaries</option>
                  <option>Supplies</option>
                  <option>Maintenance</option>
                  <option>Transport</option>
                  <option>Other</option>
                </select>
              </label>
              <label>
                Amount
                <input
                  type="number"
                  value={expenseForm.amount}
                  onChange={(e) => setExpenseForm({ ...expenseForm, amount: e.target.value })}
                />
              </label>
              <label>
                Date
                <input
                  type="date"
                  value={expenseForm.date}
                  onChange={(e) => setExpenseForm({ ...expenseForm, date: e.target.value })}
                />
              </label>
              <label>
                Payment Method
                <select
                  value={expenseForm.paymentMethod}
                  onChange={(e) =>
                    setExpenseForm({ ...expenseForm, paymentMethod: e.target.value })
                  }
                >
                  <option value="cash">Cash</option>
                  <option value="bank_transfer">Bank Transfer</option>
                  <option value="card">Card</option>
                </select>
              </label>
              <label style={{ gridColumn: '1 / -1' }}>
                Description
                <input
                  value={expenseForm.description}
                  onChange={(e) =>
                    setExpenseForm({ ...expenseForm, description: e.target.value })
                  }
                />
              </label>
            </div>
            <div className="page-actions" style={{ marginTop: '1rem' }}>
              <button
                className="btn primary"
                disabled={!expenseForm.amount}
                onClick={() =>
                  run(
                    () =>
                      api.createExpense({
                        ...expenseForm,
                        amount: Number(expenseForm.amount),
                      }),
                    'Expense recorded'
                  )
                }
              >
                Save Expense
              </button>
            </div>
          </section>

          <section className="panel">
            <div className="panel-head">
              <h2>Expense Ledger</h2>
            </div>
            <table className="table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Category</th>
                  <th>Description</th>
                  <th>Method</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody>
                {expenses.map((e) => (
                  <tr key={e.id}>
                    <td>{e.date}</td>
                    <td>{e.category}</td>
                    <td>{e.description}</td>
                    <td>{e.paymentMethod}</td>
                    <td>{pkr(e.amount)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </>
      )}

      {tab === 'reports' && report && (
        <>
          <div className="stat-grid">
            <div className="stat">
              <span className="stat-label">Total Income</span>
              <strong className="stat-value" style={{ fontSize: '1.15rem' }}>
                {pkr(summary.totalIncome)}
              </strong>
            </div>
            <div className="stat">
              <span className="stat-label">Refunds</span>
              <strong className="stat-value" style={{ fontSize: '1.15rem' }}>
                {pkr(summary.totalRefunds)}
              </strong>
            </div>
            <div className="stat">
              <span className="stat-label">Expenses</span>
              <strong className="stat-value" style={{ fontSize: '1.15rem' }}>
                {pkr(summary.totalExpenses)}
              </strong>
            </div>
            <div className="stat">
              <span className="stat-label">Net Balance</span>
              <strong className="stat-value" style={{ fontSize: '1.15rem' }}>
                {pkr(summary.netBalance)}
              </strong>
            </div>
          </div>

          <div className="split">
            <section className="panel">
              <div className="panel-head">
                <h2>Income by Payment Method</h2>
              </div>
              <table className="table">
                <thead>
                  <tr>
                    <th>Method</th>
                    <th>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(report.incomeByMethod || {}).map(([method, amount]) => (
                    <tr key={method}>
                      <td>{method}</td>
                      <td>{pkr(amount)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
            <section className="panel">
              <div className="panel-head">
                <h2>Expenses by Category</h2>
              </div>
              <table className="table">
                <thead>
                  <tr>
                    <th>Category</th>
                    <th>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(report.expensesByCategory || {}).map(([cat, amount]) => (
                    <tr key={cat}>
                      <td>{cat}</td>
                      <td>{pkr(amount)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          </div>
        </>
      )}
    </div>
  );
}
