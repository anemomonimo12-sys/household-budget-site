// Dashboard: the month at a glance — income, spending, what is left to
// assign, and the savings rate — plus the biggest spending categories, the
// next bills and the latest transactions. Every number comes from data.js.

import { CATEGORIES, PAST_MONTHS, categoryById, spentByCategory, state, totalBudgeted, totalIncome, totalSpent } from './data.js';
import { money, pct, shortDate } from './format.js';
import { incomeVsSpendingChart } from './charts.js';

function categoryBars() {
  const rows = CATEGORIES.filter((c) => c.id !== 'savings')
    .map((c) => ({ ...c, spent: spentByCategory(c.id) }))
    .sort((a, b) => b.spent - a.spent)
    .slice(0, 6);
  const max = Math.max(...rows.map((r) => r.spent), 1);
  return rows.map((r) => `
    <li class="bar-row">
      <span class="bar-label">${r.name}</span>
      <span class="bar-track"><span class="bar-fill" style="width:${pct(r.spent, max)}%;background:${r.color}"></span></span>
      <span class="bar-value">${money(r.spent)}</span>
    </li>`).join('');
}

function upcomingBills() {
  const due = state.bills
    .filter((b) => b.status === 'due')
    .sort((a, b) => a.due.localeCompare(b.due))
    .slice(0, 3);
  if (!due.length) return '<li class="muted">No bills due — everything is paid.</li>';
  return due.map((b) => `
    <li class="line-row">
      <span>${b.name}</span>
      <span class="muted">${shortDate(b.due)}</span>
      <strong>${money(b.amount)}</strong>
    </li>`).join('');
}

function recentTransactions() {
  return state.transactions.slice(0, 6).map((t) => `
    <li class="line-row">
      <span>${t.description}</span>
      <span class="tag" style="background:${categoryById(t.category).color}22;color:${categoryById(t.category).color}">${categoryById(t.category).name}</span>
      <strong class="${t.type === 'income' ? 'income' : 'spending'}">${t.type === 'income' ? '+' : '−'}${money(t.amount)}</strong>
    </li>`).join('');
}

export function dashboardView() {
  const income = totalIncome();
  const spent = totalSpent();
  const left = income - totalBudgeted();
  const savingsRate = pct(spentByCategory('savings'), income);
  const months = [...PAST_MONTHS, { month: 'Nov', income, spent }];

  return `
  <section class="hero">
    <p class="eyebrow">November 2026 · ${'The Marlowe Household'}</p>
    <h1>Where the household money went.</h1>
    <p class="lede">Every dollar of income has a job. This page shows the month so far — what came in, what went out, and what is still free to assign.</p>
  </section>
  <section class="stats">
    <div class="stat"><span class="stat-label">Income</span><strong>${money(income)}</strong><span class="muted">2 salaries + $48 refund</span></div>
    <div class="stat"><span class="stat-label">Spent</span><strong>${money(spent)}</strong><span class="muted">incl. $900 moved to savings</span></div>
    <div class="stat"><span class="stat-label">Left to assign</span><strong>${money(left)}</strong><span class="muted">of ${money(totalBudgeted())} budgeted</span></div>
    <div class="stat"><span class="stat-label">Savings rate</span><strong>${savingsRate}%</strong><span class="muted">of income set aside</span></div>
  </section>
  <section class="grid-two">
    <div class="card">
      <h2>Biggest spending</h2>
      <ul class="bars">${categoryBars()}</ul>
      <p><a href="#/budget">See the full budget →</a></p>
    </div>
    <div class="card">
      <h2>Income vs spending</h2>
      ${incomeVsSpendingChart(months)}
      <p class="muted">June to November 2026. Green is income, amber is spending.</p>
    </div>
  </section>
  <section class="grid-two">
    <div class="card">
      <h2>Bills coming up</h2>
      <ul class="lines">${upcomingBills()}</ul>
      <p><a href="#/bills">All bills →</a></p>
    </div>
    <div class="card">
      <h2>Latest transactions</h2>
      <ul class="lines">${recentTransactions()}</ul>
      <p><a href="#/transactions">All transactions →</a></p>
    </div>
  </section>`;
}
