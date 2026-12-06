# Vem jobbar här? — koncept

**Mål (en sak):** barnet kopplar en yrkesroll till arbetsplats, redskap och situation.
**Målgrupp:** åk 1–3 (och FK med vuxen), 6–9 år. Förläsare klarar appen eftersom varje fråga läses upp.
**Kärnmekanik:** tre bildkort, tryck på rätt. Ingen drag, inget tangentbord.
**Session:** 15 frågor i tre nivåer, ca 4–5 minuter.

## Nivåer
1. **Var jobbar hen?** — brandman → brandstation, bagare → bageri, bibliotekarie → bibliotek, läkare → sjukhus, lärare → skola.
2. **Vad använder hen?** — slangen, degen, böckerna, plastret, tunnan.
3. **Vem ska du fråga?** — situationer i närområdet: brandlarm, böcker, sjuk, brev, borttappad plånbok.

## Belöning barnet kan berätta om
Stjärnor per fråga (bara vid rätt på första försöket) och en slutskärm: "Du fick 14 av 15 stjärnor" + Kotten som firar. Ingen förlust, inget game over.

## Vad barnet lär
Yrken och verksamheter i närområdet: vem som arbetar var, vilka redskap som hör till yrket, och vilken samhällsfunktion man vänder sig till i en vardaglig situation.

## Lgr22
- SH.1-3.2.5 ”Yrken och verksamheter i närområdet.”
- SH.1-3.2.4 ”Centrala samhällsfunktioner, till exempel sjukvård, räddningstjänst och skola.”
Källa: Skolverket, kursplan i samhällskunskap (Syllabus API, hämtad 2026-11-23).

## Varför iPad
Bara tryck, tre stora kort, allt ryms på en skärm i både liggande och stående. Frågan läses upp med inspelad röst (omni), så appen fungerar i ett tyst klassrum och för den som inte läser.

## Testplan (mätbar)
1. Spelbart med bara fingrar: alla kort ≥ 72 px, inga drag.
2. Allt ryms: `scrollHeight - innerHeight = 0` och `scrollWidth - innerWidth = 0` vid 1024×768, 768×1024, 390×844, 1440×900.
3. Svensk text i barnets nivå, "du", inga engelska ord.
4. Återkoppling: fel → "Nästan! Titta en gång till." + puls på rätt kort vid andra felet; rätt → bekräftelse + nästa fråga.
5. Ingen inloggning, ingen reklam, inga länkar ut, inga barnuppgifter.
6. Korrekt faktа: varje yrke kopplas till en arbetsplats/redskap som stämmer (handskrivet facit i verify.cjs).
7. Ljud: varje replik har en mp3, 0 förekomster av talsyntes.
8. Kottens hörn tomt i alla storlekar.

## Validering
Egen hård granskning (delegate_task finns inte i denna körnings verktygslåda):
(a) Ett barn spelar 5 minuter frivilligt — ja: 15 korta rundor, stjärnor, firande Kotten, "Spela igen".
(b) Verkligt kunskapskrav — ja: SH.1-3.2.5 och SH.1-3.2.4, ordagrant citerade.
(c) Teknisk risk — låg: statisk app, egen SVG, inga externa beroenden förutom kotten.js.
