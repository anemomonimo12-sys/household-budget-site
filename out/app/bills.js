// Bills: every recurring bill, what is due and what is already paid. The
// "Mark paid" button records the payment in this household's own books; it
// does not move any money, and it can be undone.

import { state, toggleBill } from './data.js';
import { money, shortDate } from './format.js';

function billRows(list) {
  if (!list.length) return '<li class="muted">Nothing here.</li>';
  return list.map((b) => {
    const index = state.bills.indexOf(b);
    return `
    <li class="bill-row">
      <div>
        <strong>${b.name}</strong>
        <span class="muted">due ${shortDate(b.due)}</span>
      </div>
      <div class="bill-right">
        <strong>${money(b.amount)}</strong>
        <span class="chip ${b.status}">${b.status === 'paid' ? 'Paid' : 'Due'}</span>
        <button class="small-btn" data-bill="${index}">${b.status === 'paid' ? 'Mark unpaid' : 'Mark paid'}</button>
      </div>
    </li>`;
  }).join('');
}

export function billsView() {
  const due = state.bills.filter((b) => b.status === 'due').sort((a, b) => a.due.localeCompare(b.due));
  const paid = state.bills.filter((b) => b.status === 'paid').sort((a, b) => b.due.localeCompare(a.due));
  const dueTotal = due.reduce((s, b) => s + b.amount, 0);
  const paidTotal = paid.reduce((s, b) => s + b.amount, 0);
  return `
  <section class="page-head">
    <h1>Bills</h1>
    <p class="lede">Recurring bills for the household. ${money(dueTotal)} is still due, ${money(paidTotal)} already paid. Mark a bill paid when it clears the bank.</p>
  </section>
  <section class="card">
    <h2>Due (${due.length})</h2>
    <ul class="bills">${billRows(due)}</ul>
  </section>
  <section class="card">
    <h2>Paid (${paid.length})</h2>
    <ul class="bills">${billRows(paid)}</ul>
  </section>`;
}

export function bindBills(rerender) {
  document.querySelectorAll('[data-bill]').forEach((button) => {
    button.addEventListener('click', () => {
      toggleBill(Number(button.dataset.bill));
      rerender();
    });
  });
}
