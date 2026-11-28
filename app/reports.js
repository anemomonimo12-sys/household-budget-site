// Reports: the month in context. A six-month income-versus-spending chart, a
// donut of where the money went, and three plain-language takeaways the
// household can act on.

import { CATEGORIES, PAST_MONTHS, categoryById, spentByCategory, state, totalIncome, totalSpent } from './data.js';
import { money, pct } from './format.js';
import { categoryDonut, incomeVsSpendingChart } from './charts.js';

function topCategory() {
  return CATEGORIES.map((c) => ({ ...c, spent: spentByCategory(c.id) }))
    .sort((a, b) => b.spent - a.spent)[0];
}

function biggestSingle() {
  return state.transactions
    .filter((t) => t.type === 'spending')
    .sort((a, b) => b.amount - a.amount)[0];
}

export function reportsView() {
  const income = totalIncome();
  const spent = totalSpent();
  const months = [...PAST_MONTHS, { month: 'Nov', income, spent }];
  const parts = CATEGORIES
    .map((c) => ({ name: c.name, value: spentByCategory(c.id), color: c.color }))
    .filter((p) => p.value > 0)
    .sort((a, b) => b.value - a.value);
  const top = topCategory();
  const biggest = biggestSingle();
  const daily = spent / 28;
  const savingsRate = pct(spentByCategory('savings'), income);

  return `
  <section class="page-head">
    <h1>Reports</h1>
    <p class="lede">Six months of the household's money, and where November's ${money(spent)} went.</p>
  </section>
  <section class="card">
    <h2>Income vs spending — Jun to Nov 2026</h2>
    ${incomeVsSpendingChart(months)}
    <p class="muted">Green is income, amber is spending. November is the lightest month of the half-year so far.</p>
  </section>
  <section class="grid-two">
    <div class="card">
      <h2>Where it went</h2>
      <div class="donut-wrap">
        ${categoryDonut(parts)}
        <ul class="legend">
          ${parts.slice(0, 6).map((p) => `<li><span class="swatch" style="background:${p.color}"></span>${p.name} — ${money(p.value)} (${pct(p.value, spent)}%)</li>`).join('')}
        </ul>
      </div>
    </div>
    <div class="card">
      <h2>Three things worth knowing</h2>
      <ol class="takeaways">
        <li><strong>${top.name}</strong> is the biggest category at ${money(top.spent)} — ${pct(top.spent, spent)}% of all spending. ${top.id === 'housing' ? 'Rent is fixed, so the lever is everywhere else.' : 'It is worth a look before next month’s plan.'}</li>
        <li>The biggest single payment was <strong>${biggest.description}</strong> at ${money(biggest.amount)} (${categoryById(biggest.category).name}).</li>
        <li>The household spent about <strong>${money(daily)} a day</strong> and set aside ${savingsRate}% of income. Keeping the daily average under $170 would leave another $200 for goals next month.</li>
      </ol>
      <p><a href="#/budget">Adjust next month’s budget →</a></p>
    </div>
  </section>`;
}
