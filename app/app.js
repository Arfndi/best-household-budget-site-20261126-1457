'use strict';

const STORAGE_KEY = 'ledgernest-household-v1';
const COLORS = ['#1f7a5c', '#d98a2b', '#386f9e', '#7563a8', '#c0503f', '#4f8f7b', '#a66a2c', '#5b7f95'];
const INCOME_CATEGORIES = ['Salary', 'Freelance', 'Interest', 'Other income'];
const NEEDS = new Set(['Housing', 'Groceries', 'Utilities', 'Transport', 'Childcare', 'Health']);
const MONTH_NAMES = {
  '2026-09': 'September 2026',
  '2026-10': 'October 2026',
  '2026-11': 'November 2026'
};

const ui = {
  month: '2026-11',
  view: 'overview',
  typeFilter: 'all',
  search: '',
  category: 'all',
  sort: 'date-desc'
};

function seedState() {
  const tx = (date, name, category, type, amount, account, note) => ({ date, name, category, type, amount, account, note: note || '' });
  const raw = [
    tx('2026-09-01', 'Maya salary', 'Salary', 'income', 4850, 'Everyday account', 'Monthly pay'),
    tx('2026-09-02', 'Rent', 'Housing', 'expense', 1650, 'Joint bills account', 'September rent'),
    tx('2026-09-05', 'Market groceries', 'Groceries', 'expense', 214.36, 'Everyday account', 'Weekly shop'),
    tx('2026-09-09', 'Electric bill', 'Utilities', 'expense', 121.44, 'Joint bills account', ''),
    tx('2026-09-12', 'Jonah design invoice', 'Freelance', 'income', 980, 'Everyday account', 'Brand refresh deposit'),
    tx('2026-09-14', 'Childcare', 'Childcare', 'expense', 390, 'Joint bills account', 'After-school club'),
    tx('2026-09-18', 'Groceries', 'Groceries', 'expense', 186.20, 'Everyday account', ''),
    tx('2026-09-21', 'Train passes', 'Transport', 'expense', 118, 'Everyday account', ''),
    tx('2026-09-24', 'Family dinner out', 'Dining', 'expense', 86.40, 'Everyday account', ''),
    tx('2026-09-27', 'Pharmacy', 'Health', 'expense', 42.18, 'Everyday account', ''),
    tx('2026-10-01', 'Maya salary', 'Salary', 'income', 4850, 'Everyday account', 'Monthly pay'),
    tx('2026-10-02', 'Rent', 'Housing', 'expense', 1650, 'Joint bills account', 'October rent'),
    tx('2026-10-04', 'Groceries', 'Groceries', 'expense', 232.75, 'Everyday account', 'Pantry restock'),
    tx('2026-10-08', 'Internet', 'Utilities', 'expense', 79.99, 'Joint bills account', ''),
    tx('2026-10-11', 'Jonah design invoice', 'Freelance', 'income', 1140, 'Everyday account', 'Website illustrations'),
    tx('2026-10-13', 'Childcare', 'Childcare', 'expense', 405, 'Joint bills account', ''),
    tx('2026-10-16', 'Groceries', 'Groceries', 'expense', 198.44, 'Everyday account', ''),
    tx('2026-10-19', 'Car service', 'Transport', 'expense', 164.90, 'Everyday account', 'Brake check'),
    tx('2026-10-22', 'Streaming bundle', 'Subscriptions', 'expense', 31.98, 'Everyday account', ''),
    tx('2026-10-25', 'Home repairs', 'Home', 'expense', 142.60, 'Everyday account', 'Tap washers and paint'),
    tx('2026-10-28', 'Groceries', 'Groceries', 'expense', 176.31, 'Everyday account', ''),
    tx('2026-11-01', 'Maya salary', 'Salary', 'income', 4850, 'Everyday account', 'Monthly pay'),
    tx('2026-11-02', 'Rent', 'Housing', 'expense', 1650, 'Joint bills account', 'November rent'),
    tx('2026-11-03', 'Weekly groceries', 'Groceries', 'expense', 186.42, 'Everyday account', 'Market and pantry staples'),
    tx('2026-11-05', 'Electric bill', 'Utilities', 'expense', 132.40, 'Joint bills account', 'Paid by direct debit'),
    tx('2026-11-06', 'Bus and train passes', 'Transport', 'expense', 96, 'Everyday account', 'Two monthly passes'),
    tx('2026-11-08', 'Childcare', 'Childcare', 'expense', 405, 'Joint bills account', 'After-school club'),
    tx('2026-11-10', 'Groceries', 'Groceries', 'expense', 172.18, 'Everyday account', 'Fruit, rice and cleaning supplies'),
    tx('2026-11-12', 'Jonah design invoice', 'Freelance', 'income', 1275, 'Everyday account', 'Packaging project milestone'),
    tx('2026-11-13', 'Pharmacy and vitamins', 'Health', 'expense', 58.74, 'Everyday account', ''),
    tx('2026-11-15', 'Groceries', 'Groceries', 'expense', 158.63, 'Everyday account', 'Weekend market run'),
    tx('2026-11-16', 'Family pizza night', 'Dining', 'expense', 64.20, 'Everyday account', 'Friday treat'),
    tx('2026-11-18', 'Internet', 'Utilities', 'expense', 79.99, 'Joint bills account', 'Fibre plan'),
    tx('2026-11-19', 'School shoes', 'Home', 'expense', 74.50, 'Everyday account', 'Two pairs on sale'),
    tx('2026-11-20', 'Interest', 'Interest', 'income', 18.42, 'Savings', 'Savings interest'),
    tx('2026-11-21', 'Groceries', 'Groceries', 'expense', 141.27, 'Everyday account', 'Baking supplies included'),
    tx('2026-11-22', 'Cinema tickets', 'Fun', 'expense', 42, 'Everyday account', 'Saturday matinee'),
    tx('2026-11-23', 'Charity donation', 'Giving', 'expense', 60, 'Everyday account', 'Food bank'),
    tx('2026-11-24', 'Water bill', 'Utilities', 'expense', 54.18, 'Joint bills account', 'Quarterly water'),
    tx('2026-11-25', 'Groceries', 'Groceries', 'expense', 129.84, 'Everyday account', 'Top-up shop'),
    tx('2026-11-26', 'Dentist check-up', 'Health', 'expense', 85, 'Everyday account', 'Family check-ups')
  ];
  return {
    nextId: 500,
    transactions: raw.map((item, index) => ({ id: 'tx-' + (index + 1), ...item })),
    budgets: {
      Housing: 1700,
      Groceries: 720,
      Utilities: 310,
      Transport: 260,
      Childcare: 420,
      Dining: 240,
      Health: 180,
      Subscriptions: 95,
      Home: 220,
      Fun: 180,
      Giving: 120
    },
    goals: [
      { id: 'goal-1', name: 'Emergency fund', target: 12000, saved: 7350, due: '2027-06-30' },
      { id: 'goal-2', name: 'Holiday gifts', target: 900, saved: 640, due: '2026-12-15' },
      { id: 'goal-3', name: 'Car repair cushion', target: 1500, saved: 925, due: '2027-02-28' },
      { id: 'goal-4', name: 'Garden project', target: 600, saved: 210, due: '2027-04-30' }
    ],
    bills: [
      { id: 'bill-1', name: 'Rent', amount: 1650, due: '2026-12-01', category: 'Housing', paid: false },
      { id: 'bill-2', name: 'Electric bill', amount: 132.40, due: '2026-11-24', category: 'Utilities', paid: true },
      { id: 'bill-3', name: 'Internet', amount: 79.99, due: '2026-11-18', category: 'Utilities', paid: true },
      { id: 'bill-4', name: 'Water bill', amount: 54.18, due: '2026-11-27', category: 'Utilities', paid: false },
      { id: 'bill-5', name: 'Home insurance', amount: 186, due: '2026-12-05', category: 'Housing', paid: false }
    ]
  };
}

let state = loadState();

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return seedState();
    const parsed = JSON.parse(saved);
    if (!parsed || !Array.isArray(parsed.transactions) || !parsed.budgets) return seedState();
    return parsed;
  } catch (error) {
    return seedState();
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function esc(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const moneyWhole = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

function fmt(amount) { return money.format(amount); }
function fmtWhole(amount) { return moneyWhole.format(amount); }
function parseAmount(value) {
  const n = Number(String(value).replace(/[$,]/g, '').trim());
  return Number.isFinite(n) && n > 0 && n <= 1000000 ? Math.round(n * 100) / 100 : null;
}
function monthLabel(month) { return MONTH_NAMES[month] || month; }
function daysInMonth(month) {
  const [year, mon] = month.split('-').map(Number);
  return new Date(year, mon, 0).getDate();
}
function prettyDate(date) {
  const parsed = new Date(date + 'T12:00:00');
  return parsed.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}
function allCategories() {
  const set = new Set([...Object.keys(state.budgets), ...INCOME_CATEGORIES]);
  state.transactions.forEach((tx) => set.add(tx.category));
  return [...set].sort((a, b) => a.localeCompare(b));
}
function monthTransactions(month = ui.month) {
  return state.transactions.filter((tx) => tx.date.startsWith(month));
}
function totalsFor(month = ui.month) {
  const rows = monthTransactions(month);
  const income = rows.filter((tx) => tx.type === 'income').reduce((sum, tx) => sum + tx.amount, 0);
  const expenses = rows.filter((tx) => tx.type === 'expense').reduce((sum, tx) => sum + tx.amount, 0);
  return { income, expenses, net: income - expenses, rows };
}
function categoryTotals(month = ui.month) {
  const map = new Map();
  monthTransactions(month).filter((tx) => tx.type === 'expense').forEach((tx) => {
    map.set(tx.category, (map.get(tx.category) || 0) + tx.amount);
  });
  return [...map.entries()].map(([category, amount]) => ({ category, amount })).sort((a, b) => b.amount - a.amount);
}
function budgetRows() {
  const spent = new Map(categoryTotals().map((row) => [row.category, row.amount]));
  const categories = new Set([...Object.keys(state.budgets), ...spent.keys()]);
  return [...categories].map((category) => {
    const limit = state.budgets[category] || 0;
    const used = spent.get(category) || 0;
    const pct = limit > 0 ? used / limit : (used > 0 ? 1 : 0);
    return { category, limit, used, pct, left: limit - used };
  }).sort((a, b) => b.pct - a.pct || b.used - a.used);
}
function pctText(pct) { return Math.round(pct * 100) + '%'; }
function barClass(pct) { return pct > 1 ? 'over' : pct >= 0.8 ? 'warn' : ''; }
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.hidden = false;
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => { toast.hidden = true; }, 3200);
}
function nextId(prefix) {
  state.nextId += 1;
  return prefix + '-' + state.nextId;
}

function renderHeader() {
  const totals = totalsFor();
  document.getElementById('pageTitle').textContent = monthLabel(ui.month).split(' ')[0] + ' at a glance';
  document.getElementById('pageSubtitle').textContent =
    `${fmt(totals.income)} came in and ${fmt(totals.expenses)} went out, leaving ${fmt(totals.net)} before savings goals and unpaid bills.`;
  document.getElementById('railSummary').textContent =
    `${monthLabel(ui.month)}: ${totals.rows.length} entries, ${fmtWhole(totals.net)} net, savings rate ${totals.income ? pctText(Math.max(0, totals.net) / totals.income) : '0%'}.`;
  document.getElementById('monthSelect').value = ui.month;
}

function renderKpis() {
  const totals = totalsFor();
  const unpaid = state.bills.filter((bill) => !bill.paid).reduce((sum, bill) => sum + bill.amount, 0);
  const safe = totals.net - unpaid;
  const savingsRate = totals.income ? Math.max(0, totals.net) / totals.income : 0;
  const cards = [
    ['Income', fmt(totals.income), 'Salary, freelance and interest'],
    ['Spending', fmt(totals.expenses), `${totals.rows.filter((tx) => tx.type === 'expense').length} expense entries`],
    ['Left after spending', fmt(totals.net), totals.net >= 0 ? 'A healthy month so far' : 'Spending is ahead of income'],
    ['Safe to spend', fmt(safe), `${fmt(unpaid)} of bills still unpaid`]
  ];
  document.getElementById('kpiGrid').innerHTML = cards.map(([label, value, note], index) => `
    <article class="kpi">
      <span>${esc(label)}</span>
      <strong class="${index === 2 || index === 3 ? (safe >= 0 ? 'positive' : 'negative') : ''}">${esc(value)}</strong>
      <p>${esc(note)}${index === 0 ? ` · savings rate ${pctText(savingsRate)}` : ''}</p>
    </article>`).join('');
}

function renderDonut() {
  const rows = categoryTotals();
  const total = rows.reduce((sum, row) => sum + row.amount, 0);
  const chart = document.getElementById('donutChart');
  const legend = document.getElementById('donutLegend');
  if (!total) {
    chart.innerHTML = '<svg viewBox="0 0 120 120" width="190" height="190"><circle cx="60" cy="60" r="44" fill="none" stroke="#e3dacb" stroke-width="18"/><text x="60" y="65" text-anchor="middle" font-size="13" fill="#6c7a72">No spending</text></svg>';
    legend.innerHTML = '<li><span>No expenses yet</span><strong>$0</strong></li>';
    return;
  }
  const top = rows.slice(0, 6);
  const other = rows.slice(6).reduce((sum, row) => sum + row.amount, 0);
  const slices = other > 0 ? [...top, { category: 'Other', amount: other }] : top;
  let offset = 25;
  const circles = slices.map((row, index) => {
    const share = row.amount / total;
    const dash = `${share * 100} ${100 - share * 100}`;
    const circle = `<circle cx="60" cy="60" r="44" fill="none" stroke="${COLORS[index % COLORS.length]}" stroke-width="18" pathLength="100" stroke-dasharray="${dash}" stroke-dashoffset="${offset}" transform="rotate(-90 60 60)"/>`;
    offset -= share * 100;
    return circle;
  }).join('');
  chart.innerHTML = `<svg viewBox="0 0 120 120" width="190" height="190">${circles}<text x="60" y="57" text-anchor="middle" font-size="15" font-weight="800" fill="#22312b">${esc(fmtWhole(total))}</text><text x="60" y="72" text-anchor="middle" font-size="9" fill="#6c7a72">spent</text></svg>`;
  legend.innerHTML = slices.map((row, index) => `
    <li><span><i style="background:${COLORS[index % COLORS.length]}"></i>${esc(row.category)}</span><strong>${esc(fmtWhole(row.amount))}</strong></li>`).join('');
}

function renderPace() {
  const rows = budgetRows().slice(0, 6);
  document.getElementById('paceList').innerHTML = rows.map((row) => `
    <div class="pace-row">
      <div class="row-top"><strong>${esc(row.category)}</strong><span>${esc(fmt(row.used))} of ${esc(fmt(row.limit))} · ${pctText(row.pct)}</span></div>
      <div class="bar"><div class="bar-fill ${barClass(row.pct)}" style="width:${Math.min(100, row.pct * 100)}%"></div></div>
      <span class="small-note">${row.left >= 0 ? fmt(row.left) + ' left' : fmt(Math.abs(row.left)) + ' over'}</span>
    </div>`).join('') || '<p class="empty">No budget categories yet.</p>';
}

function txAmountHtml(tx) {
  return `<span class="amount ${tx.type}">${tx.type === 'income' ? '+' : '−'}${esc(fmt(tx.amount))}</span>`;
}

function renderRecentAndDue() {
  const recent = [...monthTransactions()].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);
  document.getElementById('recentList').innerHTML = recent.map((tx) => `
    <div class="recent-item">
      <div><strong>${esc(tx.name)}</strong><span>${esc(prettyDate(tx.date))} · ${esc(tx.category)} · ${esc(tx.account)}</span></div>
      ${txAmountHtml(tx)}
    </div>`).join('') || '<p class="empty">No entries this month yet.</p>';

  const due = state.bills.filter((bill) => !bill.paid).sort((a, b) => a.due.localeCompare(b.due)).slice(0, 4);
  document.getElementById('dueList').innerHTML = due.map((bill) => `
    <div class="due-item">
      <div><strong>${esc(bill.name)}</strong><span>Due ${esc(prettyDate(bill.due))} · ${esc(bill.category)}</span></div>
      <span class="amount">${esc(fmt(bill.amount))}</span>
    </div>`).join('') || '<p class="empty">Every bill is marked paid. Nice and quiet.</p>';

  document.getElementById('miniGoals').innerHTML = state.goals.slice(0, 3).map((goal) => {
    const pct = Math.min(1, goal.saved / goal.target);
    return `<div class="mini-goal"><span>${esc(goal.name)}</span><strong>${pctText(pct)}</strong><div class="bar" style="grid-column:1/-1"><div class="bar-fill" style="width:${pct * 100}%"></div></div></div>`;
  }).join('');
}

function fillCategorySelects() {
  const categories = allCategories();
  const txCategory = document.getElementById('txCategory');
  const currentTx = txCategory.value;
  txCategory.innerHTML = categories.map((cat) => `<option>${esc(cat)}</option>`).join('');
  if (categories.includes(currentTx)) txCategory.value = currentTx;

  const filter = document.getElementById('categoryFilter');
  filter.innerHTML = '<option value="all">All categories</option>' + categories.map((cat) => `<option>${esc(cat)}</option>`).join('');
  filter.value = ui.category;

  const billCategory = document.getElementById('billCategory');
  billCategory.innerHTML = Object.keys(state.budgets).map((cat) => `<option>${esc(cat)}</option>`).join('');
}

function filteredTransactions() {
  const query = ui.search.trim().toLowerCase();
  let rows = monthTransactions().filter((tx) => {
    if (ui.typeFilter !== 'all' && tx.type !== ui.typeFilter) return false;
    if (ui.category !== 'all' && tx.category !== ui.category) return false;
    if (!query) return true;
    return [tx.name, tx.category, tx.account, tx.note].join(' ').toLowerCase().includes(query);
  });
  rows.sort((a, b) => {
    if (ui.sort === 'date-asc') return a.date.localeCompare(b.date);
    if (ui.sort === 'amount-desc') return b.amount - a.amount;
    if (ui.sort === 'amount-asc') return a.amount - b.amount;
    return b.date.localeCompare(a.date);
  });
  return rows;
}

function renderTransactions() {
  const rows = filteredTransactions();
  document.getElementById('txCount').textContent = `${rows.length} of ${monthTransactions().length} entries shown`;
  document.getElementById('emptyTx').hidden = rows.length > 0;
  document.getElementById('txTableBody').innerHTML = rows.map((tx) => `
    <tr>
      <td>${esc(prettyDate(tx.date))}</td>
      <td><strong>${esc(tx.name)}</strong>${tx.note ? `<span class="tx-note">${esc(tx.note)}</span>` : ''}</td>
      <td><span class="pill">${esc(tx.category)}</span></td>
      <td>${esc(tx.account)}</td>
      <td class="num">${txAmountHtml(tx)}</td>
      <td><div class="row-actions">
        <button class="button button-small" type="button" data-edit="${esc(tx.id)}">Edit</button>
        <button class="button button-small button-danger" type="button" data-delete="${esc(tx.id)}">Delete</button>
      </div></td>
    </tr>`).join('');
}

function renderBudgets() {
  const rows = budgetRows();
  const totalLimit = rows.reduce((sum, row) => sum + row.limit, 0);
  const totalUsed = rows.reduce((sum, row) => sum + row.used, 0);
  document.getElementById('planSummary').textContent = `${fmt(totalUsed)} spent of ${fmt(totalLimit)} planned`;
  document.getElementById('budgetList').innerHTML = rows.map((row) => `
    <div class="budget-row">
      <div class="row-top"><strong>${esc(row.category)}</strong><span>${esc(fmt(row.used))} spent · ${pctText(row.pct)}</span></div>
      <div class="bar"><div class="bar-fill ${barClass(row.pct)}" style="width:${Math.min(100, row.pct * 100)}%"></div></div>
      <div class="row-top" style="margin-top:9px">
        <span class="small-note">${row.left >= 0 ? fmt(row.left) + ' left this month' : fmt(Math.abs(row.left)) + ' over the limit'}</span>
        <label class="budget-controls"><span>Limit</span><input data-budget="${esc(row.category)}" inputmode="decimal" value="${row.limit.toFixed(2)}" aria-label="Monthly limit for ${esc(row.category)}"></label>
      </div>
    </div>`).join('');

  const totals = totalsFor();
  const needs = categoryTotals().filter((row) => NEEDS.has(row.category)).reduce((sum, row) => sum + row.amount, 0);
  const wants = Math.max(0, totals.expenses - needs);
  const saved = Math.max(0, totals.net);
  const income = totals.income || 1;
  document.getElementById('ruleText').textContent =
    `Needs are ${pctText(needs / income)} of income, wants ${pctText(wants / income)}, and money left over ${pctText(saved / income)}. A common guide is roughly 50 / 30 / 20.`;
  document.getElementById('ruleBars').innerHTML = [
    ['Needs', needs / income], ['Wants', wants / income], ['Left over', saved / income]
  ].map(([label, pct]) => `<div class="rule-line"><span>${label}</span><div class="bar"><div class="bar-fill" style="width:${Math.min(100, pct * 100)}%"></div></div><strong>${pctText(pct)}</strong></div>`).join('');
}

function renderGoalsAndBills() {
  document.getElementById('goalList').innerHTML = state.goals.map((goal) => {
    const pct = Math.min(1, goal.saved / goal.target);
    return `<div class="goal-row">
      <div class="row-top"><strong>${esc(goal.name)}</strong><span>${esc(fmt(goal.saved))} of ${esc(fmt(goal.target))}</span></div>
      <div class="bar"><div class="bar-fill" style="width:${pct * 100}%"></div></div>
      <span class="small-note">${pctText(pct)} saved${goal.due ? ' · due ' + esc(prettyDate(goal.due)) : ''} · ${esc(fmt(Math.max(0, goal.target - goal.saved)))} to go</span>
      <div class="goal-actions">
        <input data-goal-amount="${esc(goal.id)}" inputmode="decimal" placeholder="Add $50" aria-label="Contribution for ${esc(goal.name)}">
        <button class="button button-small button-primary" type="button" data-goal-add="${esc(goal.id)}">Add savings</button>
      </div>
    </div>`;
  }).join('') || '<p class="empty">No goals yet. Add the first one below.</p>';

  document.getElementById('billList').innerHTML = [...state.bills].sort((a, b) => a.due.localeCompare(b.due)).map((bill) => `
    <div class="bill-row">
      <div class="row-top"><strong>${esc(bill.name)}</strong><span>${esc(fmt(bill.amount))}</span></div>
      <span class="small-note">Due ${esc(prettyDate(bill.due))} · ${esc(bill.category)} · <span class="${bill.paid ? 'paid' : 'unpaid'}">${bill.paid ? 'Paid' : 'Unpaid'}</span></span>
      <div class="goal-actions">
        <button class="button button-small" type="button" data-bill-toggle="${esc(bill.id)}">${bill.paid ? 'Mark unpaid' : 'Mark paid'}</button>
        <button class="button button-small button-danger" type="button" data-bill-delete="${esc(bill.id)}">Remove</button>
      </div>
    </div>`).join('') || '<p class="empty">No bills listed.</p>';
}

function renderInsights() {
  const totals = totalsFor();
  const expenses = monthTransactions().filter((tx) => tx.type === 'expense');
  const biggest = [...expenses].sort((a, b) => b.amount - a.amount)[0];
  const daily = totals.expenses / daysInMonth(ui.month);
  const savingsRate = totals.income ? Math.max(0, totals.net) / totals.income : 0;
  const unpaid = state.bills.filter((bill) => !bill.paid).reduce((sum, bill) => sum + bill.amount, 0);
  const cards = [
    ['Savings rate', pctText(savingsRate), 'Share of income left after spending'],
    ['Average day', fmt(daily), 'Spending spread across the month'],
    ['Largest expense', biggest ? fmt(biggest.amount) : '$0', biggest ? biggest.name : 'Nothing recorded'],
    ['Bills still due', fmt(unpaid), 'Across every unpaid bill']
  ];
  document.getElementById('insightGrid').innerHTML = cards.map(([label, value, note]) => `
    <article class="kpi"><span>${esc(label)}</span><strong>${esc(value)}</strong><p>${esc(note)}</p></article>`).join('');

  const months = ['2026-09', '2026-10', '2026-11'];
  const max = Math.max(...months.flatMap((m) => { const t = totalsFor(m); return [t.income, t.expenses]; }), 1);
  document.getElementById('trendChart').innerHTML = months.map((m) => {
    const t = totalsFor(m);
    return `<div class="trend-row"><strong>${esc(monthLabel(m).split(' ')[0])}</strong><div class="trend-bars">
      <div class="trend-bar"><div class="trend-fill income" style="width:${t.income / max * 100}%"></div></div>
      <div class="trend-bar"><div class="trend-fill expense" style="width:${t.expenses / max * 100}%"></div></div>
      <span class="small-note">${esc(fmtWhole(t.income))} in · ${esc(fmtWhole(t.expenses))} out</span>
    </div></div>`;
  }).join('') + '<div class="trend-legend"><span><i style="background:#1f7a5c"></i>Income</span><span><i style="background:#d98a2b"></i>Spending</span></div>';

  const watch = budgetRows().filter((row) => row.limit > 0).slice(0, 5);
  document.getElementById('watchList').innerHTML = watch.map((row) => {
    const advice = row.pct > 1 ? 'Over the limit: pause new spending here or raise the limit on purpose.'
      : row.pct >= 0.8 ? 'Close to the limit: keep the next purchase small and deliberate.'
      : 'Comfortable: this category still has room.';
    return `<div class="watch-row"><div class="row-top"><strong>${esc(row.category)}</strong><span>${pctText(row.pct)} used</span></div>
      <div class="bar"><div class="bar-fill ${barClass(row.pct)}" style="width:${Math.min(100, row.pct * 100)}%"></div></div>
      <span class="small-note">${esc(advice)}</span></div>`;
  }).join('');
}

function render() {
  renderHeader();
  fillCategorySelects();
  renderKpis();
  renderDonut();
  renderPace();
  renderRecentAndDue();
  renderTransactions();
  renderBudgets();
  renderGoalsAndBills();
  renderInsights();
}

function setView(view) {
  ui.view = view;
  document.querySelectorAll('.view').forEach((section) => {
    section.classList.toggle('is-active', section.id === 'view-' + view);
  });
  document.querySelectorAll('[data-nav]').forEach((link) => {
    link.classList.toggle('is-active', link.dataset.nav === view);
  });
  if (location.hash !== '#' + view) history.replaceState(null, '', '#' + view);
}

function resetTransactionForm() {
  const form = document.getElementById('transactionForm');
  form.reset();
  document.getElementById('editingId').value = '';
  document.getElementById('formTitle').textContent = 'Add a transaction';
  document.getElementById('saveTxButton').textContent = 'Save transaction';
  document.getElementById('cancelEditButton').hidden = true;
  document.getElementById('formError').textContent = '';
  document.getElementById('txDate').value = ui.month + '-15';
  document.getElementById('txCategory').value = 'Groceries';
}

function addTransaction(tx) {
  state.transactions.push({ id: nextId('tx'), ...tx });
  saveState();
  render();
}

function exportCsv() {
  const rows = [['date', 'name', 'category', 'type', 'amount', 'account', 'note']];
  monthTransactions().forEach((tx) => rows.push([tx.date, tx.name, tx.category, tx.type, tx.amount.toFixed(2), tx.account, tx.note]));
  const csv = rows.map((row) => row.map((cell) => '"' + String(cell).replaceAll('"', '""') + '"').join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'ledgernest-' + ui.month + '.csv';
  link.click();
  URL.revokeObjectURL(url);
  showToast('CSV exported for ' + monthLabel(ui.month) + '.');
}

function bindEvents() {
  document.querySelectorAll('[data-nav]').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      setView(link.dataset.nav);
    });
  });

  document.getElementById('monthSelect').addEventListener('change', (event) => {
    ui.month = event.target.value;
    resetTransactionForm();
    render();
  });

  document.getElementById('globalSearch').addEventListener('input', (event) => {
    ui.search = event.target.value;
    if (ui.view !== 'transactions') setView('transactions');
    renderTransactions();
  });

  document.querySelectorAll('[data-type-filter]').forEach((button) => {
    button.addEventListener('click', () => {
      ui.typeFilter = button.dataset.typeFilter;
      document.querySelectorAll('[data-type-filter]').forEach((b) => b.classList.toggle('is-active', b === button));
      renderTransactions();
    });
  });

  document.getElementById('categoryFilter').addEventListener('change', (event) => {
    ui.category = event.target.value;
    renderTransactions();
  });
  document.getElementById('sortSelect').addEventListener('change', (event) => {
    ui.sort = event.target.value;
    renderTransactions();
  });

  document.querySelectorAll('[data-action]').forEach((button) => {
    button.addEventListener('click', () => {
      const action = button.dataset.action;
      if (action === 'focus-add') {
        setView('transactions');
        document.getElementById('txName').focus();
      } else if (action === 'export-csv') {
        exportCsv();
      } else if (action === 'print') {
        window.print();
      } else if (action === 'reset-data') {
        state = seedState();
        saveState();
        resetTransactionForm();
        render();
        showToast('Sample household data restored.');
      }
    });
  });

  document.getElementById('transactionForm').addEventListener('submit', (event) => {
    event.preventDefault();
    const name = document.getElementById('txName').value.trim();
    const amount = parseAmount(document.getElementById('txAmount').value);
    const date = document.getElementById('txDate').value;
    const error = document.getElementById('formError');
    if (!name || !amount || !date) {
      error.textContent = 'Add a name, a positive amount and a date.';
      return;
    }
    const tx = {
      name,
      amount,
      date,
      category: document.getElementById('txCategory').value,
      type: document.getElementById('txType').value,
      account: document.getElementById('txAccount').value,
      note: document.getElementById('txNote').value.trim()
    };
    const editingId = document.getElementById('editingId').value;
    if (editingId) {
      const index = state.transactions.findIndex((item) => item.id === editingId);
      if (index >= 0) state.transactions[index] = { id: editingId, ...tx };
      saveState();
      render();
      showToast('Transaction updated.');
    } else {
      addTransaction(tx);
      showToast('Transaction added.');
    }
    resetTransactionForm();
  });

  document.getElementById('cancelEditButton').addEventListener('click', resetTransactionForm);

  document.querySelectorAll('[data-quick]').forEach((button) => {
    button.addEventListener('click', () => {
      const [name, category, amount] = button.dataset.quick.split('|');
      addTransaction({ name, category, amount: Number(amount), type: 'expense', date: ui.month + '-15', account: 'Everyday account', note: 'Quick add' });
      showToast(name + ' added.');
    });
  });

  document.getElementById('txTableBody').addEventListener('click', (event) => {
    const editId = event.target.dataset.edit;
    const deleteId = event.target.dataset.delete;
    if (editId) {
      const tx = state.transactions.find((item) => item.id === editId);
      if (!tx) return;
      document.getElementById('editingId').value = tx.id;
      document.getElementById('txName').value = tx.name;
      document.getElementById('txAmount').value = tx.amount.toFixed(2);
      document.getElementById('txDate').value = tx.date;
      document.getElementById('txCategory').value = tx.category;
      document.getElementById('txType').value = tx.type;
      document.getElementById('txAccount').value = tx.account;
      document.getElementById('txNote').value = tx.note || '';
      document.getElementById('formTitle').textContent = 'Edit transaction';
      document.getElementById('saveTxButton').textContent = 'Save changes';
      document.getElementById('cancelEditButton').hidden = false;
      document.getElementById('txName').focus();
    }
    if (deleteId) {
      state.transactions = state.transactions.filter((item) => item.id !== deleteId);
      saveState();
      render();
      showToast('Transaction deleted.');
    }
  });

  document.getElementById('budgetList').addEventListener('change', (event) => {
    const category = event.target.dataset.budget;
    if (!category) return;
    const amount = parseAmount(event.target.value);
    if (!amount) {
      showToast('Budget limit must be a positive amount.');
      renderBudgets();
      return;
    }
    state.budgets[category] = amount;
    saveState();
    render();
    showToast(category + ' limit set to ' + fmt(amount) + '.');
  });

  document.getElementById('categoryForm').addEventListener('submit', (event) => {
    event.preventDefault();
    const name = document.getElementById('newCategoryName').value.trim();
    const limit = parseAmount(document.getElementById('newCategoryLimit').value);
    const error = document.getElementById('categoryError');
    if (!name || !limit) { error.textContent = 'Name the category and give it a positive limit.'; return; }
    if (state.budgets[name]) { error.textContent = 'That category already exists. Edit its limit in the list.'; return; }
    state.budgets[name] = limit;
    saveState();
    event.target.reset();
    error.textContent = '';
    render();
    showToast(name + ' added to the plan.');
  });

  document.getElementById('goalList').addEventListener('click', (event) => {
    const id = event.target.dataset.goalAdd;
    if (!id) return;
    const input = document.querySelector(`[data-goal-amount="${id}"]`);
    const amount = parseAmount(input.value);
    if (!amount) { showToast('Enter a positive savings amount.'); return; }
    const goal = state.goals.find((item) => item.id === id);
    goal.saved = Math.min(goal.target, Math.round((goal.saved + amount) * 100) / 100);
    saveState();
    render();
    showToast(fmt(amount) + ' added to ' + goal.name + '.');
  });

  document.getElementById('goalForm').addEventListener('submit', (event) => {
    event.preventDefault();
    const name = document.getElementById('goalName').value.trim();
    const target = parseAmount(document.getElementById('goalTarget').value);
    const savedRaw = document.getElementById('goalSaved').value.trim();
    const saved = savedRaw ? parseAmount(savedRaw) : 0;
    const error = document.getElementById('goalError');
    if (!name || !target || saved === null || saved > target) { error.textContent = 'Give the goal a name, a target, and savings no larger than the target.'; return; }
    state.goals.push({ id: nextId('goal'), name, target, saved, due: document.getElementById('goalDue').value });
    saveState();
    event.target.reset();
    error.textContent = '';
    render();
    showToast(name + ' goal added.');
  });

  document.getElementById('billList').addEventListener('click', (event) => {
    const toggleId = event.target.dataset.billToggle;
    const deleteId = event.target.dataset.billDelete;
    if (toggleId) {
      const bill = state.bills.find((item) => item.id === toggleId);
      bill.paid = !bill.paid;
      saveState();
      render();
      showToast(bill.name + (bill.paid ? ' marked paid.' : ' marked unpaid.'));
    }
    if (deleteId) {
      state.bills = state.bills.filter((item) => item.id !== deleteId);
      saveState();
      render();
      showToast('Bill removed.');
    }
  });

  document.getElementById('billForm').addEventListener('submit', (event) => {
    event.preventDefault();
    const name = document.getElementById('billName').value.trim();
    const amount = parseAmount(document.getElementById('billAmount').value);
    const due = document.getElementById('billDue').value;
    const error = document.getElementById('billError');
    if (!name || !amount || !due) { error.textContent = 'Add a bill name, a positive amount and a due date.'; return; }
    state.bills.push({ id: nextId('bill'), name, amount, due, category: document.getElementById('billCategory').value, paid: false });
    saveState();
    event.target.reset();
    error.textContent = '';
    render();
    showToast(name + ' bill added.');
  });
}

function runSelfTest() {
  const checks = [];
  try {
    setView('transactions');
    document.getElementById('txName').value = 'Self test lemons';
    document.getElementById('txAmount').value = '12.34';
    document.getElementById('txDate').value = ui.month + '-20';
    document.getElementById('txCategory').value = 'Groceries';
    document.getElementById('txType').value = 'expense';
    document.getElementById('transactionForm').dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    checks.push(document.getElementById('txTableBody').textContent.includes('Self test lemons'));

    const budgetInput = document.querySelector('[data-budget="Groceries"]');
    budgetInput.value = '777';
    budgetInput.dispatchEvent(new Event('change', { bubbles: true }));
    checks.push(state.budgets.Groceries === 777);

    setView('goals');
    const toggle = document.querySelector('[data-bill-toggle]');
    const before = toggle.textContent;
    toggle.click();
    checks.push(document.querySelector('[data-bill-toggle]').textContent !== before);

    const goalInput = document.querySelector('[data-goal-amount]');
    goalInput.value = '25';
    document.querySelector('[data-goal-add]').click();
    checks.push(state.goals[0].saved > 7350);
  } catch (error) {
    checks.push(false);
  }
  const passed = checks.every(Boolean);
  document.title = passed ? 'TEST PASS' : 'TEST FAIL';
  document.body.dataset.test = passed ? 'pass' : 'fail';
}

function init() {
  const params = new URLSearchParams(location.search);
  const hashView = location.hash.replace('#', '');
  const startView = params.get('view') || hashView || 'overview';
  bindEvents();
  render();
  resetTransactionForm();
  setView(['overview', 'transactions', 'plan', 'goals', 'insights'].includes(startView) ? startView : 'overview');
  if (params.get('test') === '1') runSelfTest();
}

document.addEventListener('DOMContentLoaded', init);
