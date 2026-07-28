# Critero — Soft Sprout design system

Följ det här systemet för all UI i repot. Tokens ligger i `critero-tokens.css` och `theme.ts`,
komponentklasserna i `critero-components.css`. Hela specifikationen står i `README.md`.

## Icke förhandlingsbart

- Bakgrunden är `paper` #FFFDF7 eller `oat` #F4F2E8. Aldrig ren vit, aldrig en gradient.
- Typsnitt: Nunito 700/800 för rubriker, siffror och knapptexter. Nunito Sans för brödtext.
  IBM Plex Mono bara för metadata och kod. Inga andra familjer.
- `sprout-600` #7C8C46 är den enda primära handlingsfärgen. En accent per yta.
  Blush är känsla och destruktivt, honey är tidspress och sviter, sky är neutral information.
- Allt interaktivt är en pilla med `min-height: 44px` och en fokusring på 3 px `#A8BC72`
  vid 2 px offset. Behållare har radie 12, 16 eller 20. Inga fyrkantiga hörn.
- Avstånd i 4 px-steg: 4, 8, 12, 16, 24, 32, 48, 64. Kortpadding 24, sektionsrytm 64.
  Blanda aldrig 20 och 24 i samma vy.
- Brödtext 15 px med radavstånd 1,7 och `text-wrap: pretty`. Ingenting i en läryta går under
  15 px utom mono-etiketter och bildtexter.
- Skuggor i två steg: raised vid hovring, overlay för modal, popover och toast. Båda varmtonade.
- Övergångar: 160 ms ease-out för tillstånd, 320 ms cubic-bezier(.2,.8,.2,1) för maskotens
  entré. Respektera alltid `prefers-reduced-motion`.

## Maskoten

Critero är en figur med tio fasta poser i `assets/`, adresserade genom `buddy` i `theme.ts`.

- En maskot per skärm, och bara när den bär betydelse. Inga dekorativa maskotar.
- Välj pose från tillstånd, aldrig för hand. Använd `valjPose()` i `theme.ts`:
  rätt svar → cheer, fel eller nytt försök → determined, tomt läge eller hjälp → puzzled,
  sökning → explore, pass igång → focus, 45 minuter passerade → breathe,
  kurs klar → celebrate, inloggning → welcome, lektionsintro → reading.
- Storlekar: 32 inline, 44–64 i kort, 120–200 i helskärmstillstånd. Färga aldrig om, konturera,
  spegelvänd, sträck eller skugga bilden. Lägg den aldrig på ett foto, en mättad yta eller i en
  datatabell.
- `alt=""`. Maskoten är dekorativ, texten bär budskapet.
- Poserna waving, pointing, sleepy, duo och oops är inte ritade än. Skeppa utan maskot hellre
  än att sätta dit fel pose.

## Tonfall

Varmt, enkelt, du-tilltal, korta meningar. Uppmuntra ansträngning, inte begåvning
("Den där gick förlorad, du har två försök kvar"). Aldrig läxa upp, aldrig mer än ett
utropstecken per skärm, inga emojier. Fira bara det någon faktiskt förtjänat.

## Tillgänglighet

AA-kontrast som minimum för varje kombination av text och bakgrund. 44 px träffytor i alla
brytpunkter. Återkoppling efter ett svar tar emot fokus. Status bärs aldrig av färgen ensam,
ordet står alltid i märket.

## Mörkt läge

Finns inte. Specifikationen definierar ett ljust läge och slår fast att bakgrunden ska vara
paper eller oat. Bygg inte ett mörkt tema genom att invertera, det behöver ritas.
