# Critero Design System

> Husets designspråk: skogsgrön, sand, varm svart, Space Grotesk, ljust och mörkt tema.
> Det här är vad `npm install github:Criterio-inc/critero-design-system` ger, och det som
> ALLA Critero-projekt ska använda.
>
> Undantag: Förändringskompassen kör ett eget språk, Soft Sprout, som ligger på grenen
> `soft-sprout` med maskot och en varmare palett. Det gäller enbart det projektet och ska
> inte tas in någon annanstans.

Tech & AI React component styles. Palette: forest green, sand, warm black.

## Install

Distribueras via GitHub (inte npm-registret) — funkar i alla projekt, även moln-byggen:

```bash
npm install github:Criterio-inc/critero-design-system
npm install lucide-react-motion
```

Uppdatera till senaste i ett projekt: `npm update critero-design-system`

### Ren HTML (utan npm) — via CDN

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/Criterio-inc/critero-design-system@main/critero-tokens.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/Criterio-inc/critero-design-system@main/critero-components.css">
```

## Setup

```tsx
import 'critero-design-system/critero-tokens.css';
import 'critero-design-system/critero-components.css';
import { setTheme } from 'critero-design-system';
setTheme('dark');
```

## Component classes

| Class | Usage |
|-------|-------|
| cr-btn cr-btn-primary | Primary button |
| cr-btn cr-btn-secondary | Secondary button |
| cr-btn cr-btn-ghost | Ghost button |
| cr-btn cr-btn-danger | Danger button |
| cr-btn-sm / cr-btn-lg | Size modifiers |
| cr-input | Text input |
| cr-input--error | Error state |
| cr-label / cr-field / cr-hint / cr-error-msg | Form layout |
| cr-badge cr-badge-{success,warning,danger,info,primary,neutral} | Status badges |
| cr-card / cr-card-header / cr-card-body / cr-card-footer | Card layout |
| cr-alert cr-alert-{info,success,warning,danger} | Alert banners |
| cr-table | Data table |
| cr-toggle / cr-toggle.on | Switch toggle |
| cr-spinner | Loading spinner |
| cr-skeleton | Shimmer skeleton |
| cr-chat / cr-chat-msg--ai / cr-chat-msg--user | Chat UI |
| cr-chat-bubble / cr-chat-bubble--user | Message bubbles |
| cr-avatar-ai / cr-avatar-user | Avatars |
| cr-typing / cr-typing-dot | Typing indicator |
| cr-divider | Horizontal rule |

## TypeScript

```tsx
import { token, colors, spacing, setTheme, toggleTheme } from 'critero-design-system';

<div style={{ background: token.surface, color: token.text }} />

setTheme('dark');
toggleTheme();
colors.primary.light  // '#3d6e50'
spacing[4]            // '16px'
```

## Token quick-reference

| Token | Description |
|-------|-------------|
| --cr-bg | Page background |
| --cr-surface | Cards, panels |
| --cr-primary | Forest green accent |
| --cr-text | Primary text |
| --cr-text-muted | Secondary text |
| --cr-text-subtle | Hints, placeholders, small print |
| --cr-border | Default border |
| --cr-space-4 | 16px (standard gap) |
| --cr-radius-lg | 8px |
| --cr-font | Space Grotesk |
| --cr-font-mono | JetBrains Mono |

## Palette

| | Dark | Light |
|-|------|-------|
| Background | #0a0a09 | #f0ead8 |
| Surface | #161614 | #faf6ed |
| Primary | #4a8a62 | #3d6e50 |
| Text | #e4dfc8 | #1a1a12 |
| Text muted | #9c9a80 | #5a5848 |
| Text subtle | #8f8c74 | #6e6a55 |
| Danger | #c05848 | #8a3828 |

## Contrast

Alla tre texttoner klarar WCAG AA (4,5:1) mot varje bakgrundston i sitt eget
tema, `--cr-surface-overlay` inräknad. Lägsta värdet i systemet är subtle på
overlay i mörkt tema: 4,52:1. Räkna om kontrasten innan du dämpar en textton,
och lita inte på att en token bara bär dekor — `--cr-text-subtle` är
placeholder-färg och placeholder är text.

MIT - Critero-app-design
