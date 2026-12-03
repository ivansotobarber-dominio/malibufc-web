import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import assert from 'node:assert/strict';

const scope = { window: {} };
runInNewContext(readFileSync(new URL('../js/config.js', import.meta.url), 'utf8'), scope);
const { calendar, statistics } = scope.window.MALIBU_CONFIG;
for (const season of statistics.seasons) {
  const totals = { matches: 0, wins: 0, draws: 0, losses: 0, goalsFor: 0, goalsAgainst: 0 };
  for (const event of calendar.events.filter(e => e.statusLabel === 'Final' && [e.home, e.away].includes(season.team))) {
    const score = event.resultLabel.split(/[–-]/).map(Number);
    assert.equal(score.length, 2);
    assert(score.every(Number.isFinite));
    const [gf, ga] = event.home === season.team ? score : score.reverse();
    totals.matches++;
    totals[gf > ga ? 'wins' : gf === ga ? 'draws' : 'losses']++;
    totals.goalsFor += gf;
    totals.goalsAgainst += ga;
  }
  for (const key of Object.keys(totals)) assert.equal(season[key], totals[key], `${season.team}: ${key}`);
  console.log(`PASS: ${season.team} ${JSON.stringify(totals)}`);
}
assert.equal(calendar.verifiedOn, '2026-12-03');
assert.equal(new Set(calendar.events.map(e => e.id)).size, calendar.events.length);
assert.equal(calendar.events.filter(e => e.statusLabel === 'Final').length, 19);
assert.equal(calendar.events.filter(e => e.statusLabel === 'Final' && !e.report).length, 9);
const rescheduled = calendar.events.find(e => e.id === '2026-11-03-malibu-hacendado');
assert.equal(rescheduled.statusLabel, 'Final');
assert.equal(rescheduled.dateISO, '2026-11-26T20:30:00+00:00');
assert.equal(rescheduled.resultLabel, '1–5');
assert.equal(rescheduled.venue, 'El Tablero I');
assert.equal(rescheduled.originalDateISO, '2026-11-03T20:30:00+00:00');
assert(!rescheduled.report);
for (const [id, score] of [
  ['2026-11-05-malibu-fc', '4–3'],
  ['2026-11-12-malibu-fc', '2–8'],
  ['2026-11-19-malibu-hacendado', '1–6'],
  ['2026-10-15-malibu-fc', '3–5'],
  ['2026-10-29-malibu-fc', '2–4']
]) {
  const event = calendar.events.find(e => e.id === id);
  assert.equal(event.statusLabel, 'Final');
  assert.equal(event.resultLabel, score);
  assert(!event.report, `${id}: no inventar crónicas`);
}
const scheduled = calendar.events.filter(e => e.statusLabel === 'Próximo');
assert.equal(scheduled.length, 3);
assert.deepEqual(Array.from(scheduled, e => e.dateISO).sort(), [
  '2026-12-03T21:30:00+00:00',
  '2026-12-10T21:30:00+00:00',
  '2026-12-17T20:30:00+00:00'
]);
assert(scheduled.every(e => !e.resultLabel && !e.report));
assert(!scheduled.some(e => [e.home, e.away].includes('Malibú FC')));
for (const event of calendar.events) {
  assert(Number.isFinite(Date.parse(event.dateISO)), `${event.id}: fecha válida`);
  const time = new Intl.DateTimeFormat('es-ES', { timeZone: 'Atlantic/Canary', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date(event.dateISO));
  assert(event.dateLabel.endsWith(time), `${event.id}: hora canaria ${time}`);
}
const next = calendar.events.filter(e => e.statusLabel === 'Próximo' && e.dateISO && [e.home, e.away].includes('Malibú Hacendado')).sort((a,b) => new Date(a.dateISO) - new Date(b.dateISO))[0];
assert.equal(next.away, 'Dream Team F7');
assert.equal(next.dateISO, '2026-12-03T21:30:00+00:00');
console.log('PASS: 19 resultados, nueve crónicas pendientes, tres próximas fechas y zona horaria canaria.');

const union = calendar.events.find(e => e.id === '2026-11-10-malibu-hacendado');
assert.equal(union.statusLabel, 'Final');
assert.equal(union.resultLabel, '5–3');
assert.equal(union.scorers.reduce((sum, player) => sum + player.goals, 0), 5);
assert.equal(union.scorers.find(p => p.name === 'Nacho Arias (Nay)').goals, 1);
assert.equal(union.scorers.find(p => p.name === 'Fer Rizo').goals, 2);
assert.equal(union.reportAnchor, `/inicio/#${union.reportId}`);
assert(union.report.text.includes('corrige la atribución de MyGol'));
assert.equal(union.report.awards.find(a => a.label === 'MVP').player, 'Ginés');
console.log('PASS: Servicios Unión, cinco goles oficiales del club y crónica enlazada.');
