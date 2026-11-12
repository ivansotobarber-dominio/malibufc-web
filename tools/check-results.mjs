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
const postponed = calendar.events.find(e => e.id === '2026-11-03-malibu-hacendado');
assert.equal(postponed.statusLabel, 'Aplazado');
assert(!postponed.dateISO && !postponed.resultLabel && !postponed.report);
assert(postponed.originalDateISO && postponed.statusNote);
const next = calendar.events.filter(e => e.statusLabel === 'Próximo' && e.dateISO && [e.home, e.away].includes('Malibú Hacendado')).sort((a,b) => new Date(a.dateISO) - new Date(b.dateISO))[0];
assert.equal(next.id, '2026-11-19-malibu-hacendado');
console.log('PASS: aplazado sin marcador ni nueva fecha y fuera de próximos encuentros.');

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
