// Hearth Ledger data: one household's November 2026 budget, kept as plain
// data. Every figure the site shows is computed from these rows, so the
// dashboard, budget page and reports can never disagree with each other.

export const HOUSEHOLD = {
  name: 'The Marlowe Household',
  members: 'Daniel & Priya Marlowe, with Maya (9) and Leo (6)',
  month: 'November 2026',
  currency: 'USD',
};

// Monthly spending limits per category. "Savings" is money moved to savings,
// so its limit is the planned transfer, not spending.
export const CATEGORIES = [
  { id: 'housing', name: 'Housing', limit: 1850, color: '#1d4d3b' },
  { id: 'groceries', name: 'Groceries', limit: 720, color: '#2e7d5b' },
  { id: 'transport', name: 'Transport', limit: 410, color: '#d98e32' },
  { id: 'utilities', name: 'Utilities', limit: 400, color: '#7a9e7e' },
  { id: 'dining', name: 'Dining out', limit: 320, color: '#c96f4a' },
  { id: 'entertainment', name: 'Entertainment', limit: 180, color: '#8a6fb8' },
  { id: 'health', name: 'Health', limit: 240, color: '#4a90a4' },
  { id: 'kids', name: 'Kids & school', limit: 380, color: '#b85c8a' },
  { id: 'clothing', name: 'Clothing', limit: 150, color: '#6b7fa3' },
  { id: 'home', name: 'Home & garden', limit: 200, color: '#9a8a5b' },
  { id: 'savings', name: 'Savings', limit: 900, color: '#1d4d3b' },
  { id: 'misc', name: 'Miscellaneous', limit: 120, color: '#8a8a7a' },
];

export function categoryById(id) {
  return CATEGORIES.find((c) => c.id === id) ?? { id, name: id, limit: 0, color: '#888' };
}

// One row per money movement. type is 'income' or 'spending'; amount is
// always positive and the type decides the sign.
export const TRANSACTIONS = [
  { date: '2026-11-01', description: 'Daniel — salary, Novak Design Studio', category: 'misc', amount: 4200, type: 'income' },
  { date: '2026-11-01', description: 'Priya — salary, Riverside Clinic', category: 'misc', amount: 2650, type: 'income' },
  { date: '2026-11-01', description: 'Rent — Marlowe House', category: 'housing', amount: 1850, type: 'spending' },
  { date: '2026-11-01', description: 'Transfer to savings', category: 'savings', amount: 900, type: 'spending' },
  { date: '2026-11-02', description: 'Whole Foods Market', category: 'groceries', amount: 142.6, type: 'spending' },
  { date: '2026-11-03', description: 'Shell — fuel', category: 'transport', amount: 48.2, type: 'spending' },
  { date: '2026-11-04', description: 'Streaming subscription', category: 'entertainment', amount: 15.49, type: 'spending' },
  { date: '2026-11-05', description: 'City Gym — monthly membership', category: 'health', amount: 45, type: 'spending' },
  { date: '2026-11-06', description: "Trader Joe's", category: 'groceries', amount: 96.4, type: 'spending' },
  { date: '2026-11-07', description: 'School lunch top-up — Maya & Leo', category: 'kids', amount: 60, type: 'spending' },
  { date: '2026-11-08', description: 'Electric bill — City Power', category: 'utilities', amount: 132, type: 'spending' },
  { date: '2026-11-09', description: 'Ride to the airport', category: 'transport', amount: 22.5, type: 'spending' },
  { date: '2026-11-10', description: 'Pizza night — family dinner', category: 'dining', amount: 38.75, type: 'spending' },
  { date: '2026-11-11', description: 'Pharmacy — cold medicine', category: 'health', amount: 28.9, type: 'spending' },
  { date: '2026-11-12', description: 'Internet — broadband', category: 'utilities', amount: 79, type: 'spending' },
  { date: '2026-11-13', description: 'Farmers market', category: 'groceries', amount: 54.3, type: 'spending' },
  { date: '2026-11-14', description: "Kids' shoes — Leo", category: 'clothing', amount: 72, type: 'spending' },
  { date: '2026-11-14', description: 'Refund — returned jacket', category: 'misc', amount: 48, type: 'income' },
  { date: '2026-11-15', description: 'Sushi dinner — date night', category: 'dining', amount: 64.2, type: 'spending' },
  { date: '2026-11-16', description: 'Monthly bus pass — Daniel', category: 'transport', amount: 52, type: 'spending' },
  { date: '2026-11-17', description: 'Water bill', category: 'utilities', amount: 64, type: 'spending' },
  { date: '2026-11-18', description: 'Costco — weekly shop', category: 'groceries', amount: 186.45, type: 'spending' },
  { date: '2026-11-19', description: 'Movie night — cinema tickets', category: 'entertainment', amount: 34, type: 'spending' },
  { date: '2026-11-20', description: 'Dentist copay — Priya', category: 'health', amount: 85, type: 'spending' },
  { date: '2026-11-21', description: 'Phone bill — family plan', category: 'utilities', amount: 112, type: 'spending' },
  { date: '2026-11-22', description: 'Takeaway Thai', category: 'dining', amount: 42.1, type: 'spending' },
  { date: '2026-11-23', description: 'Hardware store — shelf brackets', category: 'home', amount: 58.9, type: 'spending' },
  { date: '2026-11-24', description: 'Car insurance — monthly premium', category: 'transport', amount: 148, type: 'spending' },
  { date: '2026-11-25', description: "Piano lesson — Maya", category: 'kids', amount: 95, type: 'spending' },
  { date: '2026-11-26', description: 'Groceries — Thanksgiving week', category: 'groceries', amount: 128.75, type: 'spending' },
  { date: '2026-11-27', description: 'Coffee & pastries', category: 'dining', amount: 18.4, type: 'spending' },
  { date: '2026-11-28', description: 'Garden supplies — winter mulch', category: 'home', amount: 36.5, type: 'spending' },
];

// Recurring bills. status is 'paid' or 'due'; marking one paid is the
// household's own record, not a payment.
export const BILLS = [
  { name: 'Rent — Marlowe House', amount: 1850, due: '2026-12-01', status: 'due' },
  { name: 'School fees — term 2', amount: 210, due: '2026-11-28', status: 'due' },
  { name: 'Streaming subscription', amount: 15.49, due: '2026-12-04', status: 'due' },
  { name: 'City Gym — membership', amount: 45, due: '2026-12-05', status: 'due' },
  { name: 'Electric bill — City Power', amount: 132, due: '2026-12-12', status: 'due' },
  { name: 'Internet — broadband', amount: 79, due: '2026-12-15', status: 'due' },
  { name: 'Water bill', amount: 64, due: '2026-12-18', status: 'due' },
  { name: 'Phone bill — family plan', amount: 112, due: '2026-12-21', status: 'due' },
  { name: 'Car insurance — monthly premium', amount: 148, due: '2026-11-24', status: 'paid' },
  { name: 'Rent — Marlowe House', amount: 1850, due: '2026-11-01', status: 'paid' },
  { name: 'Electric bill — City Power', amount: 132, due: '2026-11-08', status: 'paid' },
  { name: 'Internet — broadband', amount: 79, due: '2026-11-12', status: 'paid' },
];

// Savings goals, with what is already set aside.
export const GOALS = [
  { name: 'Emergency fund', target: 6000, saved: 4350, note: 'Six months of essentials, for the unexpected.' },
  { name: 'Family holiday', target: 2400, saved: 1150, note: 'A week by the coast next summer.' },
  { name: 'New car down payment', target: 8000, saved: 2700, note: 'Replacing the 2014 hatchback in 2027.' },
  { name: 'Kids’ education', target: 5000, saved: 1900, note: 'School trips and summer camp.' },
];

// Past months, for the reports chart. November is computed live from the
// transactions above so it always matches the rest of the site.
export const PAST_MONTHS = [
  { month: 'Jun', income: 6850, spent: 4620 },
  { month: 'Jul', income: 6850, spent: 4890 },
  { month: 'Aug', income: 6850, spent: 5120 },
  { month: 'Sep', income: 6850, spent: 4780 },
  { month: 'Oct', income: 6850, spent: 4935 },
];

// --- Live state -----------------------------------------------------------
// The views read and mutate this one object, then re-render. Nothing is
// stored anywhere else, so every page always shows the same numbers.

export const state = {
  transactions: TRANSACTIONS.map((t) => ({ ...t })),
  bills: BILLS.map((b) => ({ ...b })),
  goals: GOALS.map((g) => ({ ...g })),
  limits: Object.fromEntries(CATEGORIES.map((c) => [c.id, c.limit])),
};

export function totalIncome() {
  return state.transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
}

export function totalSpent() {
  return state.transactions
    .filter((t) => t.type === 'spending')
    .reduce((sum, t) => sum + t.amount, 0);
}

export function totalBudgeted() {
  return CATEGORIES.reduce((sum, c) => sum + state.limits[c.id], 0);
}

// Money spent in one category this month, from the transactions.
export function spentByCategory(id) {
  return state.transactions
    .filter((t) => t.type === 'spending' && t.category === id)
    .reduce((sum, t) => sum + t.amount, 0);
}

// Adds a transaction to the front of the ledger (newest first). A row with
// no positive amount is refused, so a half-filled form can never corrupt
// the totals. Returns true when the row was added.
export function addTransaction(tx) {
  if (!(tx.amount > 0)) return false;
  state.transactions.unshift({ ...tx });
  return true;
}

export function deleteTransaction(index) {
  state.transactions.splice(index, 1);
}

export function setLimit(id, limit) {
  state.limits[id] = limit;
}

export function toggleBill(index) {
  const bill = state.bills[index];
  bill.status = bill.status === 'paid' ? 'due' : 'paid';
}

export function contributeToGoal(index, amount) {
  state.goals[index].saved = Math.min(
    state.goals[index].target,
    state.goals[index].saved + amount,
  );
}

export function addGoal(goal) {
  state.goals.push({ ...goal, saved: 0 });
}
