// Chart builders. Both return inline SVG strings, drawn from the numbers
// handed in — no library, no canvas, nothing fetched. The bars and donut
// slices are plain SVG shapes, so they render the same on desktop and phone.

import { moneyShort } from './format.js';

// Grouped bars: one group per month, an income bar and a spending bar.
export function incomeVsSpendingChart(months) {
  const width = 640;
  const height = 260;
  const padLeft = 48;
  const padBottom = 28;
  const padTop = 12;
  const chartW = width - padLeft - 16;
  const chartH = height - padTop - padBottom;
  const max = Math.max(...months.map((m) => Math.max(m.income, m.spent))) * 1.1;
  const groupW = chartW / months.length;
  const barW = Math.min(26, (groupW - 24) / 2);

  let bars = '';
  months.forEach((m, i) => {
    const x = padLeft + i * groupW + (groupW - barW * 2 - 6) / 2;
    const incomeH = (m.income / max) * chartH;
    const spentH = (m.spent / max) * chartH;
    bars += `<rect x="${x.toFixed(1)}" y="${(padTop + chartH - incomeH).toFixed(1)}" width="${barW}" height="${incomeH.toFixed(1)}" rx="3" fill="#1d4d3b"><title>${m.month} income ${moneyShort(m.income)}</title></rect>`;
    bars += `<rect x="${(x + barW + 6).toFixed(1)}" y="${(padTop + chartH - spentH).toFixed(1)}" width="${barW}" height="${spentH.toFixed(1)}" rx="3" fill="#d98e32"><title>${m.month} spending ${moneyShort(m.spent)}</title></rect>`;
    bars += `<text x="${(padLeft + i * groupW + groupW / 2).toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="12" fill="#5a6b62">${m.month}</text>`;
  });

  const grid = [0.25, 0.5, 0.75, 1].map((f) => {
    const y = padTop + chartH * (1 - f);
    return `<line x1="${padLeft}" y1="${y.toFixed(1)}" x2="${width - 16}" y2="${y.toFixed(1)}" stroke="#e3ddd0" stroke-width="1"/><text x="${padLeft - 6}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="#8a968e">${moneyShort(max * f)}</text>`;
  }).join('');

  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Income versus spending by month" class="chart">${grid}${bars}<line x1="${padLeft}" y1="${padTop + chartH}" x2="${width - 16}" y2="${padTop + chartH}" stroke="#c9c2b2" stroke-width="1"/></svg>`;
}

// A donut of shares: each slice is a category's share of the month's spend.
export function categoryDonut(parts) {
  const size = 220;
  const center = size / 2;
  const radius = 88;
  const hole = 58;
  const total = parts.reduce((sum, p) => sum + p.value, 0);
  if (total <= 0) return '<p class="muted">No spending recorded yet.</p>';

  let angle = -Math.PI / 2;
  let slices = '';
  for (const part of parts) {
    const share = part.value / total;
    const sweep = share * Math.PI * 2;
    const large = sweep > Math.PI ? 1 : 0;
    const x1 = center + radius * Math.cos(angle);
    const y1 = center + radius * Math.sin(angle);
    const x2 = center + radius * Math.cos(angle + sweep);
    const y2 = center + radius * Math.sin(angle + sweep);
    const ix1 = center + hole * Math.cos(angle + sweep);
    const iy1 = center + hole * Math.sin(angle + sweep);
    const ix2 = center + hole * Math.cos(angle);
    const iy2 = center + hole * Math.sin(angle);
    // A thin paper-coloured stroke separates neighbouring slices, so two
    // categories with similar colours stay readable at a glance.
    slices += `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${radius} ${radius} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} L ${ix1.toFixed(1)} ${iy1.toFixed(1)} A ${hole} ${hole} 0 ${large} 0 ${ix2.toFixed(1)} ${iy2.toFixed(1)} Z" fill="${part.color}" stroke="#faf7f0" stroke-width="2"><title>${part.name}: ${Math.round(share * 100)}%</title></path>`;
    angle += sweep;
  }
  const biggest = parts[0];
  return `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Spending by category" class="donut">${slices}<text x="${center}" y="${center - 6}" text-anchor="middle" font-size="13" fill="#5a6b62">Top category</text><text x="${center}" y="${center + 14}" text-anchor="middle" font-size="14" font-weight="700" fill="#22312b">${biggest.name}</text></svg>`;
}
