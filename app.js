// Shared page logic. Content lives in content.js — edit that, not this file.
function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function setHeader() {
  document.querySelectorAll("[data-business]").forEach(el => (el.textContent = SITE.businessName));
}

function renderDocList(target, items, withDate) {
  const el = document.getElementById(target);
  if (!items.length) { el.innerHTML = '<li class="empty">Nothing posted yet.</li>'; return; }
  el.innerHTML = items.map(d => {
    const sub = withDate && d.date
      ? new Date(d.date + "T12:00").toLocaleDateString(undefined, { month: "long", day: "numeric", year: "numeric" })
      : (d.note || "");
    return `<li><a href="${esc(d.file)}" target="_blank" rel="noopener"><strong>${esc(d.title)}</strong><span>${esc(sub)}</span></a></li>`;
  }).join("");
}

function toast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg; t.style.display = "block";
  clearTimeout(t._h); t._h = setTimeout(() => (t.style.display = "none"), 2200);
}

const fmtDate = (d, opts = { month: "long", day: "numeric", year: "numeric" }) =>
  new Date(d + "T12:00").toLocaleDateString(undefined, opts);
const todayStr = () => new Date().toLocaleDateString("en-CA");
const daysUntil = d => Math.round((new Date(d + "T12:00") - new Date(todayStr() + "T12:00")) / 86400000);
const isNew = d => { const n = -daysUntil(d); return n >= 0 && n <= 14; };
const money = n => "$" + Number(n).toFixed(2);

/* Newsletters: grouped by year, newest first, searchable. */
function renderNewsletters() {
  const q = (document.getElementById("q")?.value || "").trim().toLowerCase();
  const items = [...NEWSLETTERS].sort((a, b) => b.date.localeCompare(a.date))
    .filter(d => !q || d.title.toLowerCase().includes(q));
  const el = document.getElementById("docs");
  if (!items.length) { el.innerHTML = '<p class="empty">' + (q ? "No newsletters match." : "Nothing posted yet.") + "</p>"; return; }
  const years = [...new Set(items.map(d => d.date.slice(0, 4)))];
  el.innerHTML = years.map(y => `<h2 class="group">${y}</h2><ul class="list">${
    items.filter(d => d.date.startsWith(y)).map(d => `<li><a href="${esc(d.file)}" target="_blank" rel="noopener">
      <strong>${esc(d.title)}${isNew(d.date) ? ' <em class="badge">New</em>' : ""}</strong><span>${fmtDate(d.date)}</span></a></li>`).join("")
  }</ul>`).join("");
}

/* Important dates: upcoming first with countdown, past at the bottom. */
function dateRow(d) {
  const n = daysUntil(d.date);
  const when = n === 0 ? "Today" : n === 1 ? "Tomorrow" : n > 1 ? `In ${n} days` : "";
  return `<li class="date${n === 0 ? " today" : ""}">
    <div class="cal"><b>${fmtDate(d.date, { day: "numeric" })}</b><span>${fmtDate(d.date, { month: "short" })}</span></div>
    <div><strong>${esc(d.title)}</strong><span>${fmtDate(d.date, { weekday: "long", month: "long", day: "numeric", year: "numeric" })}${when ? " · " + when : ""}</span>${d.note ? `<p>${esc(d.note)}</p>` : ""}</div></li>`;
}
function renderDates() {
  const all = [...IMPORTANT_DATES].sort((a, b) => a.date.localeCompare(b.date));
  const up = all.filter(d => daysUntil(d.date) >= 0), past = all.filter(d => daysUntil(d.date) < 0).reverse();
  document.getElementById("upcoming").innerHTML = up.length ? up.map(dateRow).join("") : '<li class="empty">No upcoming dates.</li>';
  document.getElementById("pastWrap").hidden = !past.length;
  document.getElementById("past").innerHTML = past.map(dateRow).join("");
}
function nextDate() {
  return [...IMPORTANT_DATES].filter(d => daysUntil(d.date) >= 0).sort((a, b) => a.date.localeCompare(b.date))[0];
}

/* SCC: updates feed and price list. */
function renderScc() {
  document.getElementById("updates").innerHTML = SCC_UPDATES.length ? SCC_UPDATES.map(u => `<article class="post">
    <span class="when">${fmtDate(u.date)}${isNew(u.date) ? ' <em class="badge">New</em>' : ""}</span>
    <h3>${esc(u.title)}</h3>${u.text ? `<p>${esc(u.text)}</p>` : ""}
    ${u.file ? `<a href="${esc(u.file)}" target="_blank" rel="noopener">Open attachment ›</a>` : ""}</article>`).join("")
    : '<p class="empty">No updates yet.</p>';
  document.getElementById("eff").textContent = "Effective " + fmtDate(SCC_PRICING.effective);
  drawPrices();
}
function drawPrices() {
  const q = document.getElementById("pq").value.trim().toLowerCase();
  const rows = SCC_PRICING.items.filter(r => !q || r.item.toLowerCase().includes(q));
  document.getElementById("prices").innerHTML = rows.length ? rows.map(r => {
    let ch = "";
    if (r.was != null && r.was !== r.price) {
      const up = r.price > r.was;
      ch = `<span class="chg ${up ? "up" : "down"}">${up ? "▲" : "▼"} ${money(Math.abs(r.price - r.was))}</span>`;
    }
    return `<tr><td>${esc(r.item)}<span class="unit">${esc(r.unit || "")}</span></td><td class="num">${money(r.price)}${ch}</td></tr>`;
  }).join("") : '<tr><td colspan="2" class="empty">No items match.</td></tr>';
}

/* Rankings: highlights the store picked on the Store Prep Sheet. */
function myStore() { try { return JSON.parse(localStorage.getItem("prep.store")); } catch (_) { return null; } }
function renderRankings() {
  const me = myStore();
  document.getElementById("mine").textContent = me ? `Your store (${me}) is highlighted. Change it on the Store Prep Sheet.` : "Pick your store on the Store Prep Sheet to have it highlighted here.";
  document.getElementById("boards").innerHTML = RANKINGS.map(b => `<section class="board">
    <h2>${esc(b.title)}</h2><p class="meta">${esc(b.period || "")}</p>
    <table><thead><tr><th class="num">#</th><th>Store</th><th class="num">${esc(b.measure || "")}</th></tr></thead><tbody>${
      b.rows.map((r, i) => `<tr class="${String(r.store) === String(me) ? "me" : ""}"><td class="num rank">${i < 3 ? ["🥇", "🥈", "🥉"][i] : i + 1}</td><td>Store ${esc(r.store)}</td><td class="num">${esc(r.value)}</td></tr>`).join("")
    }</tbody></table></section>`).join("") || '<p class="empty">No rankings posted yet.</p>';
}

document.addEventListener("DOMContentLoaded", setHeader);
