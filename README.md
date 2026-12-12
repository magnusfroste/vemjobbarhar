# Vem jobbar här?

Tre bilder, ett rätt svar. Barnet kopplar yrket till arbetsplatsen, redskapet och situationen – med frågan uppläst på svenska.

![Vem jobbar här?](public/kort.png)

**Spela:** https://vemjobbarhar.skolappar.org · **På Skolappar:** [skolappar.org/app/vemjobbarhar](https://www.skolappar.org/app/vemjobbarhar) · öppen källkod (MIT)

## Om appen

Vem jobbar här? är ett bildspel om yrken i närområdet. Varje fråga visas som tre tydliga bildkort och barnet trycker på det som passar. Frågan läses upp med inspelad svensk röst, så appen fungerar även för den som inte läser än och i ett tyst klassrum.

Tre nivåer bygger på varandra: först var någon jobbar (brandmannen på brandstationen, bagaren i bageriet), sedan vad yrket använder (slangen, degen, böckerna) och sist vem du ska fråga i en vardaglig situation (brandlarm, sjuk, borttappad plånbok).

Rätt svar på första försöket ger en stjärna. Ett fel kostar inget: appen säger »Nästan! Titta en gång till.« och pulsar rätt kort efter andra försöket. Efter 15 frågor firar Kotten och barnet kan spela igen. Inga konton, ingen reklam, inga länkar ut och inga uppgifter om barnet.

## Läroplanen

Vem jobbar här? följer Lgr22 och tränar det här centrala innehållet:

- **Samhällskunskap, åk 1–3 – Att leva i närområdet:** Centrala samhällsfunktioner, till exempel sjukvård, räddningstjänst och skola. (SH.1-3.2.4)
- **Samhällskunskap, åk 1–3 – Att leva i närområdet:** Yrken och verksamheter i närområdet. (SH.1-3.2.5)

## Om Skolappar

Vem jobbar här? är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Vem jobbar här? körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

## Kör lokalt

Vanlig HTML, CSS och JavaScript utan byggsteg. Servera mappen med valfri webbserver:

```bash
cd public && python3 -m http.server 8080
```

## Bygg en egen app

Koppla din AI-agent (Claude, ChatGPT, Cursor med flera) till `https://www.skolappar.org/mcp`. Agenten får byggguiden, färdiga startmallar, maskoten Kotten och kontrollerna, och den skickar in den färdiga appen för granskning.

Appen kan publiceras var som helst med en publik https-adress. [Shipholm](https://shipholm.com) är gjort för det: agenten publicerar i ett steg, varje push till `main` blir en ny version och appen körs i Europa.

## Licens

Koden är öppen källkod under MIT-licensen – se [LICENSE](LICENSE).
