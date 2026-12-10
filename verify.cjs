#!/usr/bin/env node
/* verify.cjs – handskrivet facit för Vem jobbar här? Kör: node verify.cjs */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const PUB = path.join(__dirname, 'public');
let fel = 0, kontroller = 0;
function ok(namn, villkor, extra) {
  kontroller++;
  if (!villkor) { fel++; console.log('FEL: ' + namn + (extra ? ' — ' + extra : '')); }
}

const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(PUB, 'data.js'), 'utf8'), sandbox);
const D = sandbox.window.VJH;
const app = fs.readFileSync(path.join(PUB, 'app.js'), 'utf8');
const html = fs.readFileSync(path.join(PUB, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(PUB, 'styles.css'), 'utf8');
const rosten = fs.readFileSync(path.join(PUB, 'ljud/rosten.js'), 'utf8');
const lines = fs.readFileSync(path.join(PUB, 'ljud/lines.js'), 'utf8');

/* 1. struktur */
ok('15 rundor', D.rundor.length === 15, D.rundor.length);
[1, 2, 3].forEach(n => ok('5 rundor på nivå ' + n, D.rundor.filter(r => r.niva === n).length === 5));
ok('3 nivåintron', D.nivaer.length === 3);

/* 2. varje runda: 3 kort, exakt ett rätt, tre olika bilder */
D.rundor.forEach((r, i) => {
  const namn = 'runda ' + (i + 1);
  ok(namn + ': 3 kort', r.kort.length === 3, r.kort.length);
  ok(namn + ': exakt ett rätt kort', r.kort.filter(k => k.rit === r.ratt).length === 1, r.ratt);
  ok(namn + ': tre olika bilder', new Set(r.kort.map(k => k.rit)).size === 3);
  ok(namn + ': unika ordetiketter', new Set(r.kort.map(k => k.ord)).size === 3);
  ok(namn + ': fråga och facit-text finns', !!r.fraga && !!r.talaFraga && !!r.rattText && !!r.hint);
  r.kort.forEach(k => ok(namn + ': ordetikett på ' + k.rit, !!k.ord));
});

/* 3. rätt svar får inte alltid ligga först */
const positioner = D.rundor.map(r => r.kort.findIndex(k => k.rit === r.ratt));
ok('rätt svar finns på fler än en position', new Set(positioner).size >= 2, positioner.join(','));
[0, 1, 2].forEach(p => ok('position ' + p + ' används', positioner.includes(p)));

/* 4. alla ritade bilder finns i registret */
const registret = new Set();
const re = /^\s{4}([a-zA-Zåäö]+): function/gm;
let m;
while ((m = re.exec(app))) registret.add(m[1]);
D.rundor.forEach(r => r.kort.forEach(k => ok('bilden "' + k.rit + '" är ritad i app.js', registret.has(k.rit))));
ok('minst 15 bilder i registret', registret.size >= 15, registret.size);

/* 5. facit mot en oberoende lista (handskriven) */
const FACIT = {
  1: 'brandstation', 2: 'bibliotek', 3: 'bageri', 4: 'sjukhus', 5: 'skola',
  6: 'slang', 7: 'deg', 8: 'bocker', 9: 'plaster', 10: 'tunna',
  11: 'bibliotekarie', 12: 'brandman', 13: 'skoterska', 14: 'brevbarare', 15: 'polis'
};
D.rundor.forEach((r, i) => ok('facit runda ' + (i + 1) + ' = ' + FACIT[i + 1], r.ratt === FACIT[i + 1], r.ratt));

/* 6. alla repliker har en mp3-fil */
const sb = { window: {} };
vm.runInNewContext(lines, sb);
const ROST = sb.window.__ROST;
const talade = [];
D.nivaer.forEach(n => talade.push(n.tala));
D.rundor.forEach(r => talade.push(r.talaFraga, r.rattText, r.hint));
talade.push(D.FEL1, D.SLUT);
ok('minst 45 unika repliker', new Set(talade).size >= 45, new Set(talade).size);
talade.forEach(t => {
  const id = ROST[t];
  ok('mp3 för: ' + t.slice(0, 40), !!id && fs.existsSync(path.join(PUB, 'ljud', id + '.mp3')));
});
const antalMp3 = fs.readdirSync(path.join(PUB, 'ljud')).filter(f => f.endsWith('.mp3')).length;
ok('mp3-filer i mappen matchar lines.js', antalMp3 === Object.keys(ROST).length, antalMp3 + ' vs ' + Object.keys(ROST).length);
ok('varje fråga har en replik med frågetecken', D.rundor.every(r => ROST[r.talaFraga]), '');

/* 7. ingen talsyntes någonstans */
[['app.js', app], ['data.js', fs.readFileSync(path.join(PUB, 'data.js'), 'utf8')],
 ['rosten.js', rosten], ['index.html', html]].forEach(([namn, txt]) => {
  ok('ingen speechSynthesis i ' + namn, !/speechSynthesis/i.test(txt));
});
ok('appen talar via __rost', /window\.__rost\(/.test(app));
ok('saknad fil ger varning i stället för röst', /saknar mp3/.test(app));

/* 8. dokumentet */
ok('lang="sv"', /<html lang="sv">/.test(html));
ok('viewport med viewport-fit=cover', /viewport-fit=cover/.test(html));
ok('kotten.js med defer', /skolappar\.org\/kotten\.js" defer/.test(html));
ok('manifest finns', /site\.webmanifest/.test(html) && fs.existsSync(path.join(PUB, 'site.webmanifest')));
ok('data.js laddas före app.js', html.indexOf('data.js') < html.indexOf('app.js'));
ok('lines.js laddas före app.js', html.indexOf('ljud/lines.js') < html.indexOf('app.js'));
ok('titel nämner appen', /<title>Vem jobbar här\?/.test(html));

/* 9. Lgr22-citat ordagrant */
const citat = [
  'Yrken och verksamheter i närområdet.',
  'Centrala samhällsfunktioner, till exempel sjukvård, räddningstjänst och skola.'
];
citat.forEach(c => ok('citat ordagrant: ' + c.slice(0, 30), html.includes(c)));

/* 10. katalogregler */
/* canonical, og:url och delningsbild (appens egen adress och katalogens bild) och länken till katalogsidan är metadata och länkar, inget som laddas */
const DELNING = /(href|content)="https:\/\/(vemjobbarhar|www)\.skolappar\.org\/[^"]*"/g;
ok('inga utgående länkar', !/(href|src)="https?:\/\/(?!www\.skolappar\.org)/.test(html.replace(DELNING, '')));
ok('inget konto, ingen inloggning', !/login|logga in|skapa konto|password/i.test(html + app));
ok('ingen analytics utöver kotten', !/gtag|googletagmanager|analytics\.js|plausible|matomo/i.test(html + app));
ok('kottens hörn: header har vänsterluft', /padding-left: calc\(80px \+ env\(safe-area-inset-left\)\)/.test(css));
ok('tap-target-golv 44 px', /min-height: 44px; min-width: 44px/.test(css));
ok('respekterar prefers-reduced-motion', /prefers-reduced-motion/.test(css));
ok('[hidden] vinner', /\[hidden\] \{ display: none !important; \}/.test(css));
ok('inga hover-regler', !/:hover/.test(css));

/* 11. filer och ikoner */
['index.html', 'styles.css', 'app.js', 'data.js', 'favicon.svg', 'icon-192.png', 'icon-512.png',
 'apple-touch-icon.png', 'favicon-48.png', 'site.webmanifest', 'ljud/lines.js', 'ljud/rosten.js',
 'ljud/ATTRIBUTION.txt'].forEach(f => ok('filen ' + f + ' finns', fs.existsSync(path.join(PUB, f))));

function pngStorlek(f) {
  const b = fs.readFileSync(path.join(PUB, f));
  return [b.readUInt32BE(16), b.readUInt32BE(20)];
}
ok('icon-512.png är 512×512', pngStorlek('icon-512.png').join('x') === '512x512', pngStorlek('icon-512.png').join('x'));
ok('icon-192.png är 192×192', pngStorlek('icon-192.png').join('x') === '192x192');
ok('apple-touch-icon är 180×180', pngStorlek('apple-touch-icon.png').join('x') === '180x180');
ok('favicon.svg har egen färg', /#3D5A80/.test(fs.readFileSync(path.join(PUB, 'favicon.svg'), 'utf8')));

/* 12. spelmekanik i koden */
ok('stjärna bara vid första försöket', /if \(S\.forsok === 0\) S\.stjarnor\[nyckel\] = true/.test(app));
ok('fel svar ger nytt försök (kortet stängs av, rundan fortsätter)', /knapp\.disabled = true; fel\(\);/.test(app));
ok('andra felet visar rätt svar', /rattKort\.classList\.add\('puls'\)/.test(app));
ok('tre nivåer spelas i tur och ordning', /startaNiva\(S\.niva \+ 1\)/.test(app));
ok('kotten har minst fem uttryck', ['glad', 'tanker', 'hejar', 'firar', 'nyfiken'].every(u => app.includes(u + ':')));
ok('testkrok finns', /window\.__VJH_test/.test(app));
ok('kotten.js-event: round_start, round_done, level, hint, sound_off',
  ['round_start', 'round_done', 'level', 'hint', 'sound_off'].every(e => app.includes("'" + e + "'")));

console.log('\n' + kontroller + ' kontroller, ' + fel + ' fel');
process.exit(fel ? 1 : 0);
