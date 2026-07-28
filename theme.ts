/**
 * CRITERO DESIGN SYSTEM v2 — Soft Sprout
 * theme.ts — tokens som typat objekt
 *
 *   import { color, font, text, buddy, valjPose } from 'critero-design-system/theme';
 *
 * Samma värden som i critero-tokens.css. Behöver du dem i CSS, använd
 * custom properties. Det här är för när ett värde måste räknas på i
 * JavaScript, till exempel en progressring eller ett val av maskotpose.
 */

/* ── Färg ───────────────────────────────────────────────────────── */

export const color = {
  paper: "#FFFDF7",
  oat: "#F4F2E8",

  sprout100: "#EDF1DF",
  sprout200: "#DCE3C6",
  sprout400: "#A8BC72",
  sprout600: "#7C8C46",
  sprout800: "#5C6832",

  ink: "#3F4630",
  inkMuted: "#5F6350",
  inkFaint: "#98957F",
  hairline: "#E4DFCF",

  blush100: "#FBE3DF",
  blush400: "#F0A79C",
  blush700: "#C4675A",
  blushInk: "#8A4335",

  honey100: "#FBF0D6",
  honey400: "#E8C46A",
  honey700: "#9A7420",

  sky100: "#E6EDF2",
  sky400: "#9FB7C6",
  sky700: "#4E6A7D",

  /** Texttoner avsedda att ligga på respektive tonad yta. */
  onBlush: "#A0503F",
  onHoney: "#8A6718",
} as const;

/* ── Typografi ──────────────────────────────────────────────────── */

export const font = {
  display: "'Nunito', system-ui, sans-serif",
  body: "'Nunito Sans', system-ui, sans-serif",
  mono: "'IBM Plex Mono', ui-monospace, monospace",
} as const;

export const text = {
  display: { size: 44, lh: 1.05, weight: 800, tracking: "-0.02em" },
  h1: { size: 32, lh: 1.15, weight: 800, tracking: "-0.01em" },
  h2: { size: 24, lh: 1.25, weight: 800 },
  h3: { size: 19, lh: 1.3, weight: 700 },
  metric: { size: 40, lh: 1, weight: 800, tabular: true },
  lead: { size: 17, lh: 1.6, weight: 400 },
  body: { size: 15, lh: 1.7, weight: 400 },
  small: { size: 13.5, weight: 600 },
  quote: { size: 18, lh: 1.55, weight: 400, italic: true },
  label: { size: 11, weight: 400, uppercase: true, tracking: "0.1em" },
  caption: { size: 10.5, weight: 400, uppercase: true, tracking: "0.1em" },
} as const;

/* ── Mått ───────────────────────────────────────────────────────── */

export const space = [0, 4, 8, 12, 16, 24, 32, 48, 64] as const;

export const radius = {
  input: 8,
  card: 12,
  inset: 16,
  panel: 20,
  pill: 999,
} as const;

export const shadow = {
  raised: "0 2px 6px rgba(63,70,48,.06)",
  overlay: "0 10px 28px rgba(63,70,48,.12)",
} as const;

export const motion = {
  state: "160ms ease-out",
  buddy: "320ms cubic-bezier(.2,.8,.2,1)",
} as const;

export const tapMin = 44;
export const focusRing = "0 0 0 3px #A8BC72";

/* ── Maskoten ───────────────────────────────────────────────────── */

export type BuddyPose =
  | "welcome"
  | "focus"
  | "reading"
  | "explore"
  | "puzzled"
  | "cheer"
  | "celebrate"
  | "breathe"
  | "determined"
  | "hero";

/**
 * Poser som ännu inte är ritade. Behöver du en av dem: skeppa utan
 * maskot hellre än att sätta dit en pose som betyder något annat.
 */
export const ORITADE_POSER = [
  "waving",
  "pointing",
  "sleepy",
  "duo",
  "oops",
] as const;

/**
 * Sökvägar till bilderna. Paketet levererar filerna i assets/, men en
 * webbapp behöver dem under sin egen publika mapp. Kopiera dit dem och
 * peka ut basen här om den inte är /assets.
 */
export function buddyPaths(bas = "/assets"): Record<BuddyPose, string> {
  const rensad = bas.replace(/\/$/, "");
  return {
    welcome: `${rensad}/buddy-welcome.png`,
    focus: `${rensad}/buddy-focus.png`,
    reading: `${rensad}/buddy-reading.png`,
    explore: `${rensad}/buddy-explore.png`,
    puzzled: `${rensad}/buddy-puzzled.png`,
    cheer: `${rensad}/buddy-cheer.png`,
    celebrate: `${rensad}/buddy-celebrate.png`,
    breathe: `${rensad}/buddy-breathe.png`,
    determined: `${rensad}/buddy-determined.png`,
    hero: `${rensad}/buddy-hero.png`,
  };
}

export const buddy = buddyPaths();

/** Storlekssteg: inline, i kort, helskärmstillstånd. */
export const buddySize = { inline: 32, card: 64, state: 150 } as const;

export type Svarslage = "idle" | "correct" | "wrong";

export interface PoseLage {
  svarslage?: Svarslage;
  /** Minuter i pågående pass. Vid 45 tar pausen över. */
  sessionMinuter?: number;
  yta?: "signin" | "lesson" | "search" | "library" | "complete" | "empty";
}

/**
 * En härledd väljare, så att ingen skärm plockar pose för hand. Ordningen
 * är avsiktlig: ett svar som just avgetts väger tyngst, därefter att det
 * är dags för paus, sist var i produkten man befinner sig.
 *
 * Returnerar null när ingen pose passar. Rendera då ingen maskot alls,
 * hellre än en som betyder fel sak.
 */
export function valjPose(lage: PoseLage): BuddyPose | null {
  if (lage.svarslage === "correct") return "cheer";
  if (lage.svarslage === "wrong") return "determined";

  if (typeof lage.sessionMinuter === "number" && lage.sessionMinuter >= 45) {
    return "breathe";
  }

  switch (lage.yta) {
    case "signin":
      return "welcome";
    case "lesson":
      return "reading";
    case "search":
      return "explore";
    case "library":
      return "reading";
    case "complete":
      return "celebrate";
    case "empty":
      return "puzzled";
    default:
      return null;
  }
}
