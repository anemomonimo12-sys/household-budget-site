// Transactions: the full ledger for the month, with working filters and a
// form that adds a real transaction. Adding or deleting a row updates every
// other page, because they all read the same state in data.js.

import { CATEGORIES, addTransaction, categoryById, deleteTransaction, state } from './data.js';
import { escapeHtml, money, shortDate } from './format.js';

let filterCategory = 'all';
let filterType = 'all';
let filterText = '';

function filteredRows() {
  return state.transactions
    .map((t, index) => ({ ...t, index }))
    .filter((t) => (filterCategory === 'all' || t.category === filterCategory))
    .filter((t) => (filterType === 'all' || t.type === filterType))
    .filter((t) => !filterText || t.description.toLowerCase().includes(filterText));
}

function rowsHtml() {
  const rows = filteredRows();
  if (!rows.length) return '<tr><td colspan="5" class="muted">Nothing matches these filters yet.</td></tr>';
  return rows.map((t) => `
    <tr>
      <td>${shortDate(t.date)}</td>
      <td>${escapeHtml(t.description)}</td>
      <td><span class="tag" style="background:${categoryById(t.category).color}22;color:${categoryById(t.category).color}">${categoryById(t.category).name}</span></td>
      <td class="${t.type === 'income' ? 'income' : 'spending'}">${t.type === 'income' ? '+' : '−'}${money(t.amount)}</td>
      <td><button class="small-btn" data-delete="${t.index}">Delete</button></td>
    </tr>`).join('');
}

function totalsHtml() {
  const rows = filteredRows();
  const income = rows.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const spent = rows.filter((t) => t.type === 'spending').reduce((s, t) => s + t.amount, 0);
  return `<p class="muted">${rows.length} shown · in ${money(income)} · out ${money(spent)}</p>`;
}

export function transactionsView() {
  const options = CATEGORIES.map((c) => `<option value="${c.id}" ${filterCategory === c.id ? 'selected' : ''}>${c.name}</option>`).join('');
  return `
  <section class="page-head">
    <h1>Transactions</h1>
    <p class="lede">Every dollar in and out this month. Filter the list, or add a transaction you forgot.</p>
  </section>
  <section class="card">
    <form id="tx-filters" class="filters">
      <label>Category
        <select name="category">
          <option value="all">All categories</option>
          ${options}
        </select>
      </label>
      <label>Type
        <select name="type">
          <option value="all" ${filterType === 'all' ? 'selected' : ''}>All</option>
          <option value="spending" ${filterType === 'spending' ? 'selected' : ''}>Spending</option>
          <option value="income" ${filterType === 'income' ? 'selected' : ''}>Income</option>
        </select>
      </label>
      <label>Search
        <input type="search" name="q" placeholder="e.g. groceries" value="${escapeHtml(filterText)}">
      </label>
    </form>
    <div id="tx-totals">${totalsHtml()}</div>
    <div class="table-wrap">
      <table>
        <thead><tr><th>Date</th><th>Description</th><th>Category</th><th>Amount</th><th></th></tr></thead>
        <tbody id="tx-rows">${rowsHtml()}</tbody>
      </table>
    </div>
  </section>
  <section class="card">
    <h2>Add a transaction</h2>
    <form id="tx-add" class="form-grid">
      <label>Description <input type="text" name="description" required maxlength="80" placeholder="e.g. Saturday market"></label>
      <label>Amount ($) <input type="number" name="amount" required min="0.01" step="0.01" placeholder="25.00"></label>
      <label>Date <input type="date" name="date" required value="2026-11-28"></label>
      <label>Category
        <select name="category">${options}</select>
      </label>
      <label>Type
        <select name="type">
          <option value="spending">Spending</option>
          <option value="income">Income</option>
        </select>
      </label>
      <div class="form-actions"><button type="submit" class="btn">Add transaction</button></div>
    </form>
    <p id="tx-added" class="muted" role="status"></p>
  </section>`;
}

// Wire the filters and the add form after the view is in the page. Called
// by the router; re-rendering the list keeps the totals honest.
export function bindTransactions(rerender) {
  const filters = document.querySelector('#tx-filters');
  if (filters) {
    filters.addEventListener('change', (event) => {
      const form = new FormData(filters);
      filterCategory = form.get('category');
      filterType = form.get('type');
      filterText = (form.get('q') ?? '').trim().toLowerCase();
      rerender();
    });
    filters.addEventListener('input', (event) => {
      if (event.target.name === 'q') {
        filterText = event.target.value.trim().toLowerCase();
        rerender();
      }
    });
  }
  const add = document.querySelector('#tx-add');
  if (add) {
    add.addEventListener('submit', (event) => {
      event.preventDefault();
      const form = new FormData(add);
      addTransaction({
        date: form.get('date'),
        description: String(form.get('description')).trim(),
        category: form.get('category'),
        amount: Number(form.get('amount')),
        type: form.get('type'),
      });
      document.querySelector('#tx-added').textContent = 'Added — the totals on every page now include it.';
      add.reset();
      add.querySelector('[name="date"]').value = '2026-11-28';
      rerender();
    });
  }
  document.querySelectorAll('[data-delete]').forEach((button) => {
    button.addEventListener('click', () => {
      deleteTransaction(Number(button.dataset.delete));
      rerender();
    });
  });
}
