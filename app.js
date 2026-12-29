// Left-rail icons draw straight vertical left walls at x = 0.0px (center x = 1.1, stroke-width = 2.2)
const HA_ICON =
  '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
  '<path d="M1.1 10.2 12 1.2l10.9 9V21.4a1.5 1.5 0 0 1-1.5 1.5H2.6a1.5 1.5 0 0 1-1.5-1.5V10.2Z"/>' +
  '<path d="M12 22.9V11M12 18.5 8 14.2M12 16.8l4-3.8"/>' +
  '<circle cx="12" cy="9" r="1.6" fill="currentColor" stroke="none"/>' +
  '<circle cx="7.2" cy="13.4" r="1.6" fill="currentColor" stroke="none"/>' +
  '<circle cx="16.8" cy="12.2" r="1.6" fill="currentColor" stroke="none"/>' +
  "</svg>";

const PWA_ICON =
  '<svg viewBox="4 4 16 16" width="20" height="20" fill="currentColor" aria-hidden="true">' +
  '<path d="M16 20h4v-4h-4m0-2h4v-4h-4m-6-2h4V4h-4m6 4h4V4h-4m-6 10h4v-4h-4m-6 4h4v-4H4m0 10h4v-4H4m6 4h4v-4h-4M4 8h4V4H4v4Z"/>' +
  "</svg>";

const GAME_ICON =
  '<svg viewBox="1 6 22 12" width="20" height="20" fill="currentColor" aria-hidden="true">' +
  '<path d="M7 6h10a6 6 0 0 1 6 6 6 6 0 0 1-6 6c-1.78 0-3.37-.77-4.47-2h-1.06c-1.1 1.23-2.69 2-4.47 2a6 6 0 0 1-6-6 6 6 0 0 1 6-6m-1 3v2H4v2h2v2h2v-2h2v-2H8V9H6m10.5 3a1.5 1.5 0 0 0-1.5 1.5 1.5 1.5 0 0 0 1.5 1.5 1.5 1.5 0 0 0 1.5-1.5 1.5 1.5 0 0 0-1.5-1.5m2-3a1.5 1.5 0 0 0-1.5 1.5 1.5 1.5 0 0 0 1.5 1.5 1.5 1.5 0 0 0 1.5-1.5A1.5 1.5 0 0 0 18.5 9Z"/>' +
  "</svg>";

const CALENDAR_CLOCK_ICON =
  '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
  '<path d="M6.5 1.5v3M15.5 1.5v3M1.1 9h19.8"/>' +
  '<path d="M10.5 21H3.1a2 2 0 0 1-2-2V5.5a2 2 0 0 1 2-2h15.8a2 2 0 0 1 2 2V10.5"/>' +
  '<circle cx="17.5" cy="17.5" r="5.2"/>' +
  '<path d="M17.5 15.2v2.4l1.6 1.1"/>' +
  "</svg>";

const CHEVRON_ICON =
  '<svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
  '<path d="M4.25 2.25 8.25 6l-4 3.75"/>' +
  "</svg>";

const LOVELACE_ICON =
  '<svg viewBox="3 3 18 18" width="20" height="20" fill="currentColor" aria-hidden="true">' +
  '<path d="M3 3h8v10H3V3zm10 0h8v6h-8V3zM3 15h8v6H3v-6zm10-4h8v10h-8V11z"/>' +
  "</svg>";

const PUZZLE_ICON =
  '<svg viewBox="2 1 21 21" width="20" height="20" fill="currentColor" aria-hidden="true">' +
  '<path d="M20.5 11H19V7a2 2 0 0 0-2-2h-4V3.5A2.5 2.5 0 0 0 10.5 1 2.5 2.5 0 0 0 8 3.5V5H4a2 2 0 0 0-2 2v3.8h1.5c1.5 0 2.7 1.2 2.7 2.7S5 16.2 3.5 16.2H2V20a2 2 0 0 0 2 2h3.8v-1.5c0-1.5 1.2-2.7 2.7-2.7s2.7 1.2 2.7 2.7V22H17a2 2 0 0 0 2-2v-4h1.5a2.5 2.5 0 0 0 0-5Z"/>' +
  "</svg>";

const SYNC_ICON =
  '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">' +
  '<path d="M12 4V1L8 5l4 4V6c3.31 0 6 2.69 6 6 0 1.01-.25 1.97-.7 2.8l1.46 1.46A7.93 7.93 0 0 0 20 12c0-4.42-3.58-8-8-8zM12 18c-3.31 0-6-2.69-6-6 0-1.01.25-1.97.7-2.8L5.24 7.74A7.93 7.93 0 0 0 4 12c0 4.42 3.58 8 8 8v3l4-4-4-4v3z"/>' +
  "</svg>";

const PLAY_ICON =
  '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">' +
  '<path d="M8 5.14v14l11-7-11-7Z"/>' +
  "</svg>";

const EXPAND_ICON =
  '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">' +
  '<path d="M10 21v-2H6.41l4.5-4.5-1.41-1.41-4.5 4.5V14H3v7h7m11-11V3h-7v2h3.59l-4.5 4.5 1.41 1.41 4.5-4.5V10h2Z"/>' +
  "</svg>";

const CLOSE_ICON =
  '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">' +
  '<path d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41Z"/>' +
  "</svg>";

const HACS_BADGE_SRC = "https://my.home-assistant.io/badges/hacs_repository.svg";

const TAB_CONFIG = [
  { id: "ha", label: "Home Assistant", icon: HA_ICON },
  { id: "pwa", label: "Apps & PWAs", icon: PWA_ICON },
  { id: "game", label: "Games", icon: GAME_ICON },
];

const SUN_ICON = '<path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm
