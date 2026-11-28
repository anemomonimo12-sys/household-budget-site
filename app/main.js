// Router: one small single-page app. The navigation is real links to hash
// routes, each route renders its view into #app and wires its controls.
// Mutations re-render the current route, so every page stays in step.

import { HOUSEHOLD } from './data.js';
import { dashboardView } from './views.js';
import { transactionsView, bindTransactions } from './transactions.js';
import { budgetView, bindBudget } from './budget.js';
import { billsView, bindBills } from './bills.js';
import { goalsView, bindGoals } from './goals.js';
import { reportsView } from './reports.js';

const ROUTES = [
  { path: '', name: 'Dashboard', view: dashboardView, bind: null },
  { path: 'transactions', name: 'Transactions', view: transactionsView, bind: bindTransactions },
  { path: 'budget', name: 'Budget', view: budgetView, bind: bindBudget },
  { path: 'bills', name: 'Bills', view: billsView, bind: bindBills },
  { path: 'goals', name: 'Goals', view: goalsView, bind: bindGoals },
  { path: 'reports', name: 'Reports', view: reportsView, bind: null },
];

function currentPath() {
  const hash = window.location.hash.replace(/^#\/?/, '');
  return ROUTES.some((r) => r.path === hash) ? hash : '';
}

function render() {
  const path = currentPath();
  const route = ROUTES.find((r) => r.path === path) ?? ROUTES[0];
  const app = document.querySelector('#app');
  app.innerHTML = route.view();
  document.querySelectorAll('nav a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === `#/${route.path}`);
  });
  document.title = `${route.name} — Hearth Ledger`;
  if (route.bind) route.bind(render);
  window.scrollTo(0, 0);
}

function navHtml() {
  const links = ROUTES.map((r) => `<a href="#/${r.path}">${r.name}</a>`).join('');
  return `<header class="site-header">
    <a class="brand" href="#/">Hearth Ledger</a>
    <nav aria-label="Sections">${links}</nav>
  </header>`;
}

document.querySelector('#site').insertAdjacentHTML('afterbegin', navHtml());
document.querySelector('#household-line').textContent = `${HOUSEHOLD.name} · ${HOUSEHOLD.members} · ${HOUSEHOLD.month}`;
window.addEventListener('hashchange', render);
render();
