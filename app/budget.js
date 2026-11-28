// Budget: the monthly plan by category. Each row shows what was spent
// against its limit, with a progress bar that turns amber past 80% and red
// over the limit. Limits are editable — changing one updates the totals and
// the "left to assign" figure on the dashboard.

import { CATEGORIES, setLimit, spentByCategory, state, totalBudgeted, totalIncome } from './data.js';
import { money, pct } from './format.js';

function barClass(used) {
  if (used > 100) return 'over';
  if (used >= 80) return 'warn';
  return 'ok';
}

function rowsHtml() {
  return CATEGORIES.map((c) => {
    const spent = spentByCategory(c.id);
    const limit = state.limits[c.id];
    const used = pct(spent, limit);
    const left = limit - spent;
    return `
    <li class="budget-row">
      <div class="budget-top">
        <span class="budget-name" style="border-left-color:${c.color}">${c.name}</span>
        <span class="budget-numbers">${money(spent)} of ${money(limit)}</span>
      </div>
      <div class="bar-track wide"><span class="bar-fill ${barClass(used)}" style="width:${Math.min(used, 100)}%"></span></div>
      <div class="budget-bottom">
        <span class="${left < 0 ? 'over-text' : 'muted'}">${left < 0 ? `${money(-left)} over budget` : `${money(left)} left · ${used}% used`}</span>
        <label class="limit-edit">Limit $
          <input type="number" min="0" step="10" value="${limit}" data-limit="${c.id}">
        </label>
      </div>
    </li>`;
  }).join('');
}

export function budgetView() {
  const income = totalIncome();
  const budgeted = totalBudgeted();
  const left = income - budgeted;
  return `
  <section class="page-head">
    <h1>Monthly budget</h1>
    <p class="lede">The plan for November: ${money(budgeted)} assigned across ${CATEGORIES.length} categories, leaving ${money(left)} unassigned from ${money(income)} of income. Change any limit and the totals follow.</p>
  </section>
  <section class="stats">
    <div class="stat"><span class="stat-label">Income</span><strong>${money(income)}</strong></div>
    <div class="stat"><span class="stat-label">Assigned</span><strong>${money(budgeted)}</strong></div>
    <div class="stat"><span class="stat-label">Left to assign</span><strong>${money(left)}</strong></div>
  </section>
  <section class="card">
    <ul class="budget-list">${rowsHtml()}</ul>
    <p class="muted">Housing is fully spent because the rent is paid on the 1st. Utilities are close to the limit after four bills landed this month.</p>
  </section>`;
}

export function bindBudget(rerender) {
  document.querySelectorAll('[data-limit]').forEach((input) => {
    input.addEventListener('change', () => {
      const value = Math.max(0, Number(input.value) || 0);
      setLimit(input.dataset.limit, value);
      rerender();
    });
  });
}
