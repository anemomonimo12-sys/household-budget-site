// Savings goals: what the household is saving toward, how far along each
// goal is, and buttons that add money to a goal. Adding a goal of your own
// is part of the page too.

import { addGoal, contributeToGoal, state } from './data.js';
import { escapeHtml, money, pct } from './format.js';

function goalCards() {
  return state.goals.map((g, i) => {
    const used = pct(g.saved, g.target);
    const done = g.saved >= g.target;
    return `
    <article class="goal-card">
      <h3>${escapeHtml(g.name)}</h3>
      <p class="muted">${escapeHtml(g.note)}</p>
      <div class="bar-track wide"><span class="bar-fill ${done ? 'ok' : ''}" style="width:${Math.min(used, 100)}%"></span></div>
      <p><strong>${money(g.saved)}</strong> of ${money(g.target)} · ${used}%</p>
      <div class="goal-actions">
        <button class="small-btn" data-goal="${i}" data-amount="25">+ $25</button>
        <button class="small-btn" data-goal="${i}" data-amount="50">+ $50</button>
        <button class="small-btn" data-goal="${i}" data-amount="100">+ $100</button>
        <span class="muted">${done ? 'Goal reached.' : `${money(g.target - g.saved)} to go.`}</span>
      </div>
    </article>`;
  }).join('');
}

export function goalsView() {
  const totalSaved = state.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = state.goals.reduce((s, g) => s + g.target, 0);
  return `
  <section class="page-head">
    <h1>Savings goals</h1>
    <p class="lede">${money(totalSaved)} set aside toward ${money(totalTarget)} of goals. Add money to a goal when payday lands — the bar moves at once.</p>
  </section>
  <section class="goal-grid">${goalCards()}</section>
  <section class="card">
    <h2>Start a new goal</h2>
    <form id="goal-add" class="form-grid">
      <label>Goal name <input type="text" name="name" required maxlength="60" placeholder="e.g. New washing machine"></label>
      <label>Target ($) <input type="number" name="target" required min="1" step="10" placeholder="500"></label>
      <label>Why it matters <input type="text" name="note" maxlength="120" placeholder="A sentence about this goal"></label>
      <div class="form-actions"><button type="submit" class="btn">Add goal</button></div>
    </form>
    <p id="goal-added" class="muted" role="status"></p>
  </section>`;
}

export function bindGoals(rerender) {
  document.querySelectorAll('[data-goal]').forEach((button) => {
    button.addEventListener('click', () => {
      contributeToGoal(Number(button.dataset.goal), Number(button.dataset.amount));
      rerender();
    });
  });
  const add = document.querySelector('#goal-add');
  if (add) {
    add.addEventListener('submit', (event) => {
      event.preventDefault();
      const form = new FormData(add);
      addGoal({
        name: String(form.get('name')).trim(),
        target: Number(form.get('target')),
        note: String(form.get('note') || '').trim() || 'A new goal for the household.',
      });
      document.querySelector('#goal-added').textContent = 'Goal added — start putting money toward it.';
      add.reset();
      rerender();
    });
  }
}
