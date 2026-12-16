'use strict';

// The CLI paints an interactive screen. Record only the two subscription windows.
// Horizontal cursor movement separates words, color changes do not.
function asText(output) {
  return output
    .replace(/\x1b\][^\x07\x1b]*(?:\x07|\x1b\\)/g, '')
    .replace(/\x1b\[[\d;:?>!<]*m/g, '')
    .replace(/\x1b\[[\d;:?>!<]*[ -/]*[@-~]/g, ' ')
    .replace(/\x1b[()][0-9A-Za-z]|\x1b[78=>]/g, '')
    .replace(/[\x00-\x20\u00a0\u2007\u202f]+/g, ' ');
}

function resetTime(label, now) {
  const match = /^(?:(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s+([0-9]{1,2}),?\s+)?(\d{1,2})(?::(\d\d))?\s*([ap]m)?$/i.exec(label.trim());
  if (!match) return null;
  const [, month, day, h, m, suffix] = match;
  const minutes = Number(m || 0);
  if (minutes > 59 || +h > (suffix ? 12 : 23) || (suffix && +h < 1)) return null;
  const hours = suffix ? +h % 12 + (suffix.toLowerCase() === 'pm' ? 12 : 0) : +h;
  const d = new Date(now);
  if (month) {
    const n = 'jan feb mar apr may jun jul aug sep oct nov dec'.split(' ').indexOf(month.toLowerCase());
    d.setMonth(n, +day);
    if (d.getMonth() !== n || d.getDate() !== +day) return null;
  }
  d.setHours(hours, minutes, 0, 0);
  if (d.getTime() < now - 60_000) {
    if (month) d.setFullYear(d.getFullYear() + 1);
    else d.setDate(d.getDate() + 1);
  }
  return d.getTime() >= now - 60_000 && d.getTime() < now + 8 * 86400_000 ? d.getTime() : null;
}

function readWindow(section, now) {
  if (!section) return null;
  const used = /\b(\d{1,3}(?:\.\d+)?)\s*%\s*used\b/i.exec(section);
  const empty = /\b(?:no usage yet|no usage recorded|you haven.t used .{0,24}yet)\b/i.test(section);
  if (!used && !empty) return null;
  const usedPercent = used ? Number(used[1]) : 0;
  if (usedPercent > 100) return null;
  const reset = /\bResets\s+([a-z0-9,: ]{1,32})\s*\(([\w_+/-]+)\)/i.exec(section);
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const resetsAt = reset && reset[2] === zone ? resetTime(reset[1], now) : null;
  return { usedPercent, resetsAt };
}

function parseUsage(output, now = Date.now()) {
  const s = asText(output);
  const window = /Current session\b(.{0,400}?)(?=Current week|Usage credits|$)/i.exec(s);
  const weekly = /Current week\s*\(all models\)(.{0,400}?)(?=Current week|What.s|Usage credits|$)/i.exec(s);
  const fiveHour = readWindow(window?.[1], now);
  const sevenDay = readWindow(weekly?.[1], now);
  if (!fiveHour && !sevenDay) return null;
  return { fiveHour, sevenDay, sampledAt: now, timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone };
}

module.exports = { parseUsage };

