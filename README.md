# Rättighetskollen

En skolapp i samhällskunskap för åk 7–9 om mänskliga rättigheter: FN:s allmänna förklaring om de
mänskliga rättigheterna, barnkonventionen (svensk lag sedan 2020), rättigheter i vardagen, när
rättigheter krockar (yttrandefrihet på nätet mot andras skydd) och diskriminering enligt
diskrimineringslagen.

## Stationer
1. **Rättigheter i vardagen** – dra en situation till rätt artikel i FN:s förklaring (6 av 24
   situationer, fyra rättigheter per omgång).
2. **Rätt eller önskan?** – svep ett påstående: står det i barnkonventionen, eller är det en önskan?
   (7 av 23).
3. **Var går gränsen?** – dra ett inlägg till en vågskål: skyddas det av yttrandefriheten, eller kan
   det vara ett brott (olaga hot, förtal, olaga integritetsintrång, hets mot folkgrupp …)? (6 av 19).
4. **Diskriminering?** – först diskrimineringsgrunden (en av sju, eller ingen), sedan formen: direkt,
   indirekt, trakasserier eller bristande tillgänglighet (5 av 15 fall).
5. **Från 1945 till i dag** – lägg FN:s, Europas och Sveriges steg i ordning, och se vad varje steg
   ledde till (4 uppgifter med 4 av 15 händelser).
6. **Slutquiz** – 8 av 26 frågor.

Efter ett fel svar visar appen en förklaring ("så här är det"), och uppgiften kommer tillbaka en gång
i slutet av omgången. Bara första försöket ger stjärnor. Varje station slutar med "Det här kan du nu".

Varje station börjar med ett löst exempel ("Så tänker du"; FN:s artikel 1 som källa i den första), och
under uppgifterna finns en **Ledtråd** – en fråga att tänka med (i station 1 tonas också en fel ruta ned).
Ett fel svar förklarar just det felet: vad det valda alternativet betyder och varför det inte passar.
En station är **klar** vid minst 80 % rätt på första försöket (visas på startsidan, "x av 6 stationer
klara"); i omgången syns hur många rätt i rad. Varje resultat har en diskussionsfråga för klassen.

## Lgr22 (samhällskunskap 7–9)
- **SH.7-9.4.3** Friheter, rättigheter och skyldigheter i demokratiska samhällen. Dilemman som hänger
  samman med demokratiska rättigheter och skyldigheter, till exempel gränsen mellan yttrandefrihet och
  kränkningar i sociala medier.
- **SH.7-9.4.1** Kränkningar av de mänskliga rättigheterna i olika delar av världen och internationellt
  arbete för att främja mänskliga rättigheter.
- **SH.7-9.3.5** FN:s syfte, huvuduppgifter och verksamhet samt det nordiska samarbetets bakgrund och
  innehåll.
- **SH.7-9.1.1** Människors identiteter, ekonomiska resurser och möjligheter i samhället och hur dessa
  kan påverkas av bland annat socioekonomisk bakgrund, kön, ålder och etnicitet. Begreppen makt,
  rättvisa, jämlikhet och jämställdhet.

Samma id:n finns i `curriculum.json` och i appens vy "För läraren".

## Filer
- `index.html` – skärmarna · `content.js` – rättigheter, situationer, fall, händelser och quiz ·
  `app.js` – stationerna · `app.css` – appens utseende
- `core.js` och `style.css` – Skolappars stationsmall (oförändrade)
- `card.png` – kortbild för katalogen

Ren HTML, CSS och JavaScript utan byggsteg. Inget lämnar enheten utom Skolappars anonyma kodsnutt
(`kotten.js`); stjärnor och ljudval sparas i `localStorage`.
