# Critero Design System — Soft Sprout

> Den här grenen gäller ENBART Förändringskompassen. Alla andra Critero-projekt
> använder husets system på `main`, alltså skogsgrön, sand och Space Grotesk.
> Installeras med `github:Criterio-inc/critero-design-system#soft-sprout`.

Varmt gräddpapper, groddgrönt som enda handlingsfärg, rundat överallt, och en maskot som
reagerar på hur det går för den som lär sig. Systemet är ritat för Criteros utbildningsprodukter.

Kortversionen av reglerna ligger i `CLAUDE.md`. Lägg den filen i repot du bygger i, så följer
Claude Code systemet utan att bli tillsagd varje gång.

## Förhållandet till husets system

Soft Sprout och husets system är två skilda designspråk som lever i samma repo på
var sin gren. De delar inte ett enda tokennamn eller färgvärde.

| Gren | System | Används av |
|---|---|---|
| `main` | Skogsgrön, sand, Space Grotesk, ljust och mörkt tema | alla Critero-projekt |
| `soft-sprout` | Soft Sprout, ljust läge, maskot | enbart Förändringskompassen |

Standardinstallationen ger husets system. Soft Sprout måste väljas aktivt, vilket är
meningen: ett projekt som glömmer att peka ut gren ska inte råka byta designspråk.

## Installera

```bash
npm install github:Criterio-inc/critero-design-system#soft-sprout
```

Ladda typsnitten. I Next.js:

```tsx
import { Nunito, Nunito_Sans, IBM_Plex_Mono } from "next/font/google";
```

I ren HTML:

```html
<link
  href="https://fonts.googleapis.com/css2?family=Nunito:wght@700;800&family=Nunito+Sans:ital,wght@0,400;0,600;1,400&family=IBM+Plex+Mono:wght@400;500&display=swap"
  rel="stylesheet"
/>
```

Importera CSS i appens rot, tokens före komponenter:

```ts
import "critero-design-system/tokens";
import "critero-design-system/components";
```

Maskotens bilder ligger i `assets/`. En webbapp behöver dem under sin egen publika mapp:

```bash
cp node_modules/critero-design-system/assets/*.png public/assets/
```

Ligger de någon annanstans, peka ut basen med `buddyPaths("/min/mapp")`.

## Färg

| Token | Hex | Roll |
|---|---|---|
| `--paper` | #FFFDF7 | appbakgrund och kort |
| `--oat` | #F4F2E8 | nedsänkta ytor, sidskal, infällda paneler |
| `--sprout-100` | #EDF1DF | tonade paneler, chips, återkopplingsblock |
| `--sprout-200` | #DCE3C6 | kantlinjer, avdelare, progressspår, avstängt |
| `--sprout-400` | #A8BC72 | illustration, hovring, fokusring, online-prick |
| `--sprout-600` | #6A783C | primär handling, progressfyllnad, klart |
| `--sprout-800` | #5C6832 | nedtryckt, länkar på tonad yta |
| `--ink` | #3F4630 | rubriker och brödtext |
| `--ink-muted` | #5F6350 | sekundär text |
| `--ink-faint` | #6D6B5B | bildtext, metadata, platshållare |
| `--hairline` | #E4DFCF | 1 px kantlinje mot paper |
| `--blush-100/400/700` | | känsla, fel svar, destruktivt |
| `--honey-100/400/700` | | tidspress och sviter |
| `--sky-100/400/700` | | neutral information |

En accent per yta. Grodd bär all primär handling och all progress. Texten ska aldrig vara
ljusare än `--ink-faint` mot paper.

Två tokens finns för text som ligger *på* en tonad yta, där kontrasten räknas mot tonen och
inte mot paper: `--on-blush` #A0503F och `--on-honey` #8A6718.

## Typografi

Nunito 700 och 800 för allt som förkunnar, alltså rubriker, siffror och knapptexter.
Nunito Sans 400 och 600 för allt som förklarar. IBM Plex Mono bara för metadata, etiketter
och kod, aldrig för meningar någon ska läsa.

Skalan finns som tokens: `--text-display` 44, `--text-h1` 32, `--text-h2` 24, `--text-h3` 19,
`--text-metric` 40, `--text-lead` 17, `--text-body` 15, `--text-small` 13,5,
`--text-caption` 12,5, `--text-label` 11.

Ingenting inne i en läryta går under 15 px utom mono-etiketter och bildtexter.

## Mått och form

Avstånd i 4 px-steg: 4, 8, 12, 16, 24, 32, 48, 64. Kortpadding 24, sektionsrytm 64,
rutnätsmellanrum 16 tätt eller 24 normalt. Blanda aldrig 20 och 24 i samma vy.

Radier: 8 fält, 12 kort, 16 infälld panel, 20 stor panel, 999 pilla. Allt interaktivt är en
pilla. Inga fyrkantiga hörn någonstans.

Höjd i tre steg: `--border-flat`, `--shadow-raised` vid hovring, `--shadow-overlay` för modal,
popover och toast. Båda skuggorna är varmtonade.

## Komponentklasser

```html
<!-- Knappar. Alla har min-height 44 och pilla-radie. -->
<button class="cr-btn cr-btn-primary">Starta lektionen</button>
<button class="cr-btn cr-btn-secondary">Avbryt</button>
<button class="cr-btn cr-btn-ghost">Mer</button>
<button class="cr-btn cr-btn-destructive">Ta bort</button>
<button class="cr-btn cr-btn-primary cr-btn-sm">Liten</button>
<button class="cr-btn cr-btn-primary cr-btn-lg">Stor uppmaning</button>

<!-- Fält -->
<div class="cr-field">
  <label class="cr-label" for="svar">Ditt svar</label>
  <input class="cr-input" id="svar" />
  <p class="cr-hint">Ord eller siffror fungerar båda.</p>
</div>

<!-- Chips och märken -->
<button class="cr-chip" aria-pressed="true">Alla</button>
<span class="cr-badge cr-badge-level">Nivå 3</span>
<span class="cr-badge cr-badge-streak">4 dagar</span>
<span class="cr-badge cr-badge-duration">12 min</span>
<span class="cr-badge cr-badge-due">Förfaller idag</span>

<!-- Progress -->
<div class="cr-progress"><div class="cr-progress-fyllnad" style="width:58%"></div></div>
<div class="cr-ring" style="--cr-ring-procent:58"><div class="cr-ring-mitt">58%</div></div>

<!-- Svarsalternativ -->
<button class="cr-svar is-ratt">
  <span class="cr-svar-token">A</span>
  <span>Tre fjärdedelar</span>
  <span class="cr-svar-status">Rätt</span>
</button>
<div class="cr-aterkoppling"><b>Ja!</b> Tre fjärdedelar är samma sak som 0,75.</div>

<!-- Helskärmstillstånd -->
<div class="cr-state">
  <img class="cr-buddy cr-buddy-state cr-buddy-entre" src="/assets/buddy-celebrate.png" alt="" />
  <p class="cr-state-titel">Kursen är klar</p>
  <p class="cr-state-text">Du tog dig igenom alla nio stegen.</p>
  <button class="cr-btn cr-btn-primary">Hämta ditt intyg</button>
</div>
```

Övriga klasser: `cr-card`, `cr-panel`, `cr-tint`, `cr-stepper` med `cr-steg`, `cr-tabs` med
`cr-tab`, `cr-avatar`, `cr-toast`, `cr-table`, `cr-skeleton`, `cr-container`, `cr-sektion`,
`cr-grid`. Typografiklasser: `cr-display`, `cr-h1` till `cr-h3`, `cr-metric`, `cr-lead`,
`cr-text`, `cr-small`, `cr-quote`, `cr-label-mono`, `cr-caption`.

## Maskoten

En figur med fast siluett: vitt spöke, olivfärgad mössa med ordmärket, rosiga kinder, svarta
ögon. Poserna växlar, proportionerna och paletten gör det aldrig.

Tio poser finns: welcome, focus, reading, explore, puzzled, cheer, celebrate, breathe,
determined, hero. Fem är inte ritade än: waving, pointing, sleepy, duo, oops.

Välj pose från tillstånd, aldrig för hand:

```ts
import { valjPose, buddy } from "critero-design-system";

const pose = valjPose({ svarslage: "correct" }); // "cheer"
const kalla = pose ? buddy[pose] : null; // null betyder: rendera ingen maskot
```

Ordningen i väljaren är avsiktlig. Ett svar som just avgetts väger tyngst, därefter att det är
dags för paus efter 45 minuter, sist var i produkten man befinner sig. Returneras `null` ska
ingen maskot renderas alls, hellre än en som betyder fel sak.

En maskot per skärm, och bara när den bär betydelse. Cheer och celebrate används aldrig för
något användaren inte förtjänat.

## Mörkt läge

Finns inte i v2. Specifikationen definierar ett ljust läge och slår fast att bakgrunden ska
vara paper eller oat, aldrig ren vit och aldrig en gradient. Ett mörkt tema behöver ritas av
någon som kan avgöra hur grodd, rodnad, honung och himmel ska bete sig mot en mörk yta. Att
invertera värdena ger fel resultat.

Projekt som i dag har en temaväxlare behöver alltså antingen vänta med v2 eller ta bort
växlaren.

## Vad som ligger var

| Fil | Innehåll |
|---|---|
| `critero-tokens.css` | alla tokens som custom properties |
| `critero-components.css` | komponentklasserna, kräver tokens |
| `theme.ts` | samma värden typade, plus `valjPose()` och `buddyPaths()` |
| `assets/` | maskotens tio poser |
| `CLAUDE.md` | reglerna i kort form, att lägga i repot du bygger i |

Källan är designhandoffen i `design_handoff_critero_design_system/`, där referensen ligger som
`.dc.html` tillsammans med skärmbilder av varje avsnitt.
