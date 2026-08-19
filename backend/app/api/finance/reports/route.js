import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function GET() {
  const summary = store.getFinancialSummary();
  const incomeByMethod = store.payments
    .filter((p) => p.status === 'completed')
    .reduce((acc, p) => {
      acc[p.method] = (acc[p.method] || 0) + p.amount;
      return acc;
    }, {});
  const expensesByCategory = store.expenses.reduce((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + e.amount;
    return acc;
  }, {});

  return json({
    summary,
    incomeByMethod,
    expensesByCategory,
    recentPayments: store.payments.map(store.enrichPayment).slice(-5).reverse(),
    recentExpenses: [...store.expenses].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5),
    outstandingInvoices: store.feeInvoices
      .map(store.enrichInvoice)
      .filter((i) => i.outstanding > 0),
  });
}
