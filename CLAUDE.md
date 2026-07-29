# Critero Design System — Claude Code Guide

## Setup

```bash
# Installera designsystemet från GitHub (funkar i alla projekt, även moln-byggen)
npm install github:Criterio-inc/critero-design-system

# Google Fonts (i HTML-head)
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">

# Tokens (importera alltid först)
import 'critero-design-system/critero-tokens.css';
import 'critero-design-system/critero-components.css';

# Lucide icons — välj ett av:
npm install lucide-react          # standard, statiska ikoner
npm install lucide-react-motion   # drop-in replacement med hover-animationer

import { Sparkles, Bot, User, AlertCircle } from 'lucide-react';
# eller:
import { Sparkles, Bot, User, AlertCircle } from 'lucide-react-motion';
```

## Tema

Sätt tema på `<html>` elementet:
```jsx
document.documentElement.setAttribute('data-theme', 'dark'); // eller 'light'
```

## CSS-variabler — snabbreferens

| Syfte              | Token                    |
|--------------------|--------------------------|
| Sidbakgrund        | `var(--cr-bg)`           |
| Kortbakgrund       | `var(--cr-surface)`      |
| Primärfärg         | `var(--cr-primary)`      |
| Primär text        | `var(--cr-text)`         |
| Sekundär text      | `var(--cr-text-muted)`   |
| Hjälptext, placeholder | `var(--cr-text-subtle)` |
| Kantlinje          | `var(--cr-border)`       |
| Avstånd (16px)     | `var(--cr-space-4)`      |
| Radiekant (8px)    | `var(--cr-radius-lg)`    |
| Rubrikfont         | `var(--cr-font)`         |
| Kodfont            | `var(--cr-font-mono)`    |

## Komponentklasser

```jsx
{/* Knappar */}
<button className="cr-btn cr-btn-primary">Spara</button>
<button className="cr-btn cr-btn-secondary">Avbryt</button>
<button className="cr-btn cr-btn-ghost">Mer</button>
<button className="cr-btn cr-btn-danger">Ta bort</button>
<button className="cr-btn cr-btn-primary cr-btn-sm">Liten</button>
<button className="cr-btn cr-btn-primary cr-btn-lg">Stor</button>

{/* Formulär */}
<div className="cr-field">
  <label className="cr-label">E-post</label>
  <input className="cr-input" placeholder="namn@företag.se" />
  <div className="cr-hint">Valfri hjälptext</div>
</div>
<input className="cr-input cr-input--error" />
<div className="cr-error-msg">Felmeddelande</div>
<select className="cr-input cr-select">…</select>

{/* Badges */}
<span className="cr-badge cr-badge-success">Aktiv</span>
<span className="cr-badge cr-badge-danger">Fel</span>
<span className="cr-badge cr-badge-warning">Varning</span>
<span className="cr-badge cr-badge-info">Info</span>
<span className="cr-badge cr-badge-primary">Primary</span>
<span className="cr-badge cr-badge-neutral">Neutral</span>

{/* Kort */}
<div className="cr-card">
  <div className="cr-card-header">Titel</div>
  <div className="cr-card-body">Innehåll</div>
  <div className="cr-card-footer">Footer</div>
</div>

{/* Alerts */}
<div className="cr-alert cr-alert-success"><CheckCircle size={16} />Klart!</div>
<div className="cr-alert cr-alert-danger"><AlertCircle size={16} />Fel!</div>
<div className="cr-alert cr-alert-warning"><AlertTriangle size={16} />OBS!</div>
<div className="cr-alert cr-alert-info"><Info size={16} />Info</div>

{/* Tabell */}
<table className="cr-table">
  <thead><tr><th>Kolumn</th></tr></thead>
  <tbody><tr><td>Värde</td></tr></tbody>
</table>

{/* Toggle */}
<div className={`cr-toggle${enabled ? ' on' : ''}`} onClick={toggle} />

{/* Laddning */}
<div className="cr-spinner" />
<div className="cr-skeleton" style={{ height: 16, width: '60%' }} />

{/* AI Chat */}
<div className="cr-chat-msg cr-chat-msg--ai">
  <div className="cr-avatar cr-avatar-ai"><Bot size={14} /></div>
  <div className="cr-chat-bubble">AI-svar…</div>
</div>
<div className="cr-chat-msg cr-chat-msg--user">
  <div className="cr-avatar cr-avatar-user"><User size={14} /></div>
  <div className="cr-chat-bubble cr-chat-bubble--user">Fråga</div>
</div>
<div className="cr-typing">
  <div className="cr-typing-dot"/><div className="cr-typing-dot"/><div className="cr-typing-dot"/>
</div>
```

## Designprinciper

1. **Aldrig hårdkoda färger** — använd alltid `var(--cr-*)` tokens
   Alla tre texttoner klarar WCAG AA (4,5:1) mot varje bakgrundston i sitt
   tema. Dämpar du en textton lokalt, räkna om kontrasten först.
2. **4 px-grid** — avstånd alltid i multiplar: space-1(4) space-2(8) space-3(12) space-4(16)…
3. **Typografi** — `var(--cr-font)` för all UI, `var(--cr-font-mono)` för kod/nummer
4. **Ikoner** — använd `lucide-react`, storlek 14–16px i knappar, 18–20px standalone
5. **Täthet** — balanserad: card-padding 20px, form-gap 16px, section-gap 32–48px
6. **Dokument-output** — ljus bakgrund, Georgia/serif brödtext, minimal färganvändning

## Spacing-referens (vanligaste)

```
--cr-space-2  →  8px   (gap mellan ikon och text i knappar)
--cr-space-3  → 12px   (padding i badges, chips)
--cr-space-4  → 16px   (standard formulär-gap, card-padding inre)
--cr-space-5  → 20px   (card-body padding)
--cr-space-6  → 24px   (sektion-internt gap)
--cr-space-8  → 32px   (gap mellan sektioner)
--cr-space-10 → 40px   (sidmarginaler kompakt)
--cr-space-12 → 48px   (sidmarginaler standard)
```

## Dokument-output (docx/pptx/pdf)

- Bakgrund: **vit** (#ffffff)
- Rubrik 1: Georgia 26px 700 · Rubrik 2: 18px 700 · Brödtext: 12px 400
- Accentfärg `#3d6e50` används **max 10%** av ytan
- Tabellhuvud: `#1a1a12` bakgrund, sand text (`#f0ead8`)
- Alternativa rader: `rgba(61,110,80,0.05)`
