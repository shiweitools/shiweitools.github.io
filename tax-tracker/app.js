const PLATFORMS = ["Upwork", "Etsy", "Shopify", "Direct Client", "Other"];
const CATEGORIES = ["Software & SaaS", "Home Office", "Equipment", "Marketing & Ads", "Supplies", "Travel", "Professional Services", "Bank/Payment Fees", "Other"];

const sampleIncome = [
  { date: "2027-01-08", platform: "Upwork", description: "Brand identity project", gross: 2400, fees: 240 },
  { date: "2027-01-22", platform: "Etsy", description: "Handmade ceramic orders", gross: 860, fees: 78.4 },
  { date: "2027-02-03", platform: "Shopify", description: "Store sales — week 5", gross: 1520, fees: 68.9 },
  { date: "2027-02-14", platform: "Direct Client", description: "Monthly consulting retainer", gross: 3500, fees: 0 },
  { date: "2027-03-01", platform: "Upwork", description: "UX audit for SaaS client", gross: 1800, fees: 180 },
  { date: "2027-03-18", platform: "Etsy", description: "Spring collection sales", gross: 640, fees: 58.2 }
];
const sampleExpense = [
  { date: "2027-01-05", category: "Software & SaaS", description: "Design tools + project apps", amount: 89 },
  { date: "2027-01-12", category: "Home Office", description: "Internet business-use share", amount: 45 },
  { date: "2027-01-19", category: "Equipment", description: "Drawing tablet", amount: 329 },
  { date: "2027-02-02", category: "Marketing & Ads", description: "Etsy Ads — February", amount: 120 },
  { date: "2027-02-11", category: "Supplies", description: "Packaging and mailers", amount: 64.5 },
  { date: "2027-02-20", category: "Travel", description: "Client meeting transit", amount: 38 },
  { date: "2027-03-04", category: "Professional Services", description: "Bookkeeping consult", amount: 150 },
  { date: "2027-03-15", category: "Bank/Payment Fees", description: "Payment processor fees", amount: 22 }
];

let income = sampleIncome.map((r) => ({ ...r }));
let expenses = sampleExpense.map((r) => ({ ...r }));
let rate = 12;

function money(n) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);
}
function n(v) {
  const x = Number(v);
  return Number.isFinite(x) ? x : 0;
}
function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function options(list, selected) {
  return list.map((x) => "<option" + (x === selected ? " selected" : "") + ">" + esc(x) + "</option>").join("");
}

function totals() {
  const gross = income.reduce((s, r) => s + n(r.gross), 0);
  const fees = income.reduce((s, r) => s + n(r.fees), 0);
  const exp = expenses.reduce((s, r) => s + n(r.amount), 0);
  const net = gross - fees - exp;
  const seBase = 0.9235 * Math.max(0, net);
  const seTax = 0.153 * seBase;
  const federal = Math.max(0, net) * (rate / 100);
  const total = seTax + federal;
  return { gross, fees, exp, net, seBase, seTax, federal, total, quarterly: total / 4 };
}

function renderIncome() {
  const body = document.getElementById("incomeBody");
  body.innerHTML = income.map((r, i) => {
    const net = n(r.gross) - n(r.fees);
    return "<tr>"
      + "<td><input type='date' data-kind='income' data-i='" + i + "' data-f='date' value='" + esc(r.date) + "'></td>"
      + "<td><select data-kind='income' data-i='" + i + "' data-f='platform'>" + options(PLATFORMS, r.platform) + "</select></td>"
      + "<td><input data-kind='income' data-i='" + i + "' data-f='description' value='" + esc(r.description) + "'></td>"
      + "<td><input type='number' step='0.01' data-kind='income' data-i='" + i + "' data-f='gross' value='" + esc(r.gross) + "'></td>"
      + "<td><input type='number' step='0.01' data-kind='income' data-i='" + i + "' data-f='fees' value='" + esc(r.fees) + "'></td>"
      + "<td>" + money(net) + "</td>"
      + "<td><button type='button' class='ghost small-btn' data-del='income' data-i='" + i + "'>Remove</button></td>"
      + "</tr>";
  }).join("");
}

function renderExpenses() {
  const body = document.getElementById("expenseBody");
  body.innerHTML = expenses.map((r, i) => {
    return "<tr>"
      + "<td><input type='date' data-kind='expense' data-i='" + i + "' data-f='date' value='" + esc(r.date) + "'></td>"
      + "<td><select data-kind='expense' data-i='" + i + "' data-f='category'>" + options(CATEGORIES, r.category) + "</select></td>"
      + "<td><input data-kind='expense' data-i='" + i + "' data-f='description' value='" + esc(r.description) + "'></td>"
      + "<td><input type='number' step='0.01' data-kind='expense' data-i='" + i + "' data-f='amount' value='" + esc(r.amount) + "'></td>"
      + "<td><button type='button' class='ghost small-btn' data-del='expense' data-i='" + i + "'>Remove</button></td>"
      + "</tr>";
  }).join("");
}

function renderDash() {
  const t = totals();
  document.getElementById("gross").textContent = money(t.gross);
  document.getElementById("fees").textContent = money(t.fees);
  document.getElementById("exp").textContent = money(t.exp);
  document.getElementById("net").textContent = money(t.net);
  document.getElementById("seBase").textContent = money(t.seBase);
  document.getElementById("seTax").textContent = money(t.seTax);
  document.getElementById("federal").textContent = money(t.federal);
  document.getElementById("totalTax").textContent = money(t.total);
  ["q1", "q2", "q3", "q4"].forEach((id) => { document.getElementById(id).textContent = money(t.quarterly); });
}

function render() {
  renderIncome();
  renderExpenses();
  renderDash();
}

function csvEscape(v) {
  const s = String(v == null ? "" : v);
  if (/[",\n]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
  return s;
}

function downloadBlob(filename, text, type) {
  const blob = new Blob([text], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function exportCurrentCsv() {
  const lines = ["Type,Date,Platform or Category,Description,Gross or Amount,Platform Fees,Net"];
  income.forEach((r) => {
    lines.push(["Income", r.date, r.platform, r.description, n(r.gross), n(r.fees), n(r.gross) - n(r.fees)].map(csvEscape).join(","));
  });
  expenses.forEach((r) => {
    lines.push(["Expense", r.date, r.category, r.description, n(r.amount), "", ""].map(csvEscape).join(","));
  });
  const t = totals();
  lines.push("");
  lines.push(["Summary", "Gross income", t.gross].map(csvEscape).join(","));
  lines.push(["Summary", "Platform fees", t.fees].map(csvEscape).join(","));
  lines.push(["Summary", "Deductible expenses", t.exp].map(csvEscape).join(","));
  lines.push(["Summary", "Net profit", t.net].map(csvEscape).join(","));
  lines.push(["Summary", "Estimated total tax", t.total].map(csvEscape).join(","));
  lines.push(["Summary", "Quarterly target", t.quarterly].map(csvEscape).join(","));
  downloadBlob("2027-tax-tracker-current.csv", lines.join("\n"), "text/csv;charset=utf-8");
}

function bind() {
  document.getElementById("rate").addEventListener("input", (e) => {
    rate = Math.max(0, n(e.target.value));
    renderDash();
  });
  document.getElementById("addIncome").addEventListener("click", () => {
    income.push({ date: "2027-01-01", platform: "Other", description: "", gross: 0, fees: 0 });
    render();
  });
  document.getElementById("addExpense").addEventListener("click", () => {
    expenses.push({ date: "2027-01-01", category: "Other", description: "", amount: 0 });
    render();
  });
  document.getElementById("resetSample").addEventListener("click", () => {
    income = sampleIncome.map((r) => ({ ...r }));
    expenses = sampleExpense.map((r) => ({ ...r }));
    rate = 12;
    document.getElementById("rate").value = 12;
    render();
  });
  document.body.addEventListener("input", (e) => {
    const el = e.target;
    if (!el.dataset || !el.dataset.kind) return;
    const i = Number(el.dataset.i);
    const f = el.dataset.f;
    const row = el.dataset.kind === "income" ? income[i] : expenses[i];
    if (!row) return;
    row[f] = (f === "gross" || f === "fees" || f === "amount") ? n(el.value) : el.value;
    if (el.dataset.kind === "income") {
      const cell = el.closest("tr").children[5];
      cell.textContent = money(n(row.gross) - n(row.fees));
    }
    renderDash();
  });
  document.body.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-del]");
    if (!btn) return;
    const i = Number(btn.dataset.i);
    if (btn.dataset.del === "income") income.splice(i, 1);
    else expenses.splice(i, 1);
    render();
  });
  document.getElementById("exportCsv").addEventListener("click", exportCurrentCsv);
  render();
}

document.addEventListener("DOMContentLoaded", bind);
