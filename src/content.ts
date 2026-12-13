// Everything personal lives here. Edit this file to make the site yours.
import parkingPhoto from "./assets/parking.webp";
import type { Theme } from "./themes";

export type Ink = "accent" | "accent-deep" | "bg" | "fg";

export interface Project {
  title: string;
  /** Poster colours: background, text, main blob. */
  inks: [bg: Ink, fg: Ink, blob: Ink];
  /** Artwork themed after the project (themes.ts). Replaces the generated poster art. */
  theme?: Theme;
  /** Optional cover image (imported asset or URL). Replaces the generated poster art. */
  image?: string;
  /** Shown beside the enlarged card. Cards with an image or a description open in the viewer when clicked. */
  description?: string;
  /** Source link (e.g. the GitHub repo). */
  href?: string;
  /** Live site, if the project has one. */
  live?: string;
  /** Text of the live link in the viewer, when "Visit site ↗" doesn't fit (e.g. a YouTube channel). */
  liveLabel?: string;
  /** What it's built with, shown as small tags in the viewer. */
  stack?: string[];
}

export const site = {
  /** Giant hero type. Leave heroBottom empty for a single centred line. */
  heroTop: "Mark",
  heroBottom: "",
  fullName: "Mark",
  email: "mark@markveber.hu",
  spotifyProfile: "https://open.spotify.com/user/21gmnm2wz43zsxetknuljr26y",
};

/** Contact tiles, in the order they're listed. `icon` picks the brand icon in links.ts, `color` is its hover colour. */
export const links = [
  { label: "GitHub", icon: "github", note: "@MarkVebeer", color: "#f2e6d3", href: "https://github.com/MarkVebeer" },
  { label: "Spotify", icon: "spotify", note: "My music", color: "#1ed760", href: "https://open.spotify.com/user/21gmnm2wz43zsxetknuljr26y" },
  { label: "Steam", icon: "steam", note: "Add me", color: "#66c0f4", href: "https://steamcommunity.com/profiles/76561198833045139" },
  { label: "Discord", icon: "discord", note: "Send a message", color: "#5865f2", href: "https://discord.com/users/1013502143967281264" },
];

export const projects: Project[] = [
  // Mark's own projects (forks left out), most recently worked on first. Exchange Rates and Escape Room live in
  // private repos, so they show no source link; Beaver News links to its YouTube channel instead of a site.
  {
    title: "F1-Calendar", inks: ["accent", "bg", "accent-deep"], theme: "f1",
    description: "A self-hosted Formula 1 hub: the calendar with live countdowns, the results and standings of every session since 2023, live timing, lap-by-lap telemetry comparisons with a race strategy simulator, and Discord reminders with weather forecasts.",
    stack: ["Bun", "Express", "React", "SQLite", "Discord"],
    href: "https://github.com/MarkVebeer/F1-Calendar", live: "https://f1.markveber.hu",
  },
  { title: "parking job", inks: ["fg", "fg", "fg"], image: parkingPhoto, description: "professional parking job" },
  {
    title: "Beaver News", inks: ["bg", "fg", "accent"], theme: "beaver",
    description: "Short tech news videos hosted by a cartoon beaver. A Python engine turns a script into a finished vertical video: a neural text-to-speech voice, word-synced captions, animated flat graphics and sound effects, mixed and encoded, then uploaded to YouTube Shorts.",
    stack: ["Python", "Pillow", "Kokoro TTS", "FFmpeg", "YouTube API"],
    live: "https://www.youtube.com/@beavernews67", liveLabel: "Watch on YouTube ↗",
  },
  {
    title: "Exchange Rates", inks: ["fg", "bg", "accent"], theme: "rates",
    description: "Every ECB reference exchange rate of the past seven days on one page, in an Apple-style interface: a main chart with hover readouts, a sparkline card for each currency, search, gainers and losers, light and dark mode, and a choice of base currency. In Hungarian.",
    stack: ["Bun", "Vercel", "Vanilla JS", "SVG charts"],
    live: "https://arfolyamfos.vercel.app",
  },
  {
    title: "VibeShare", inks: ["bg", "fg", "accent"], theme: "vibeshare",
    description: "Screen sharing for classroom boards and TVs: every display keeps one saved link open, and the teacher's screen appears on all of them with a click. Peer-to-peer WebRTC with one shared WebCodecs encode for every display, takeover between sharers, displays that heal themselves and tested automatic deploys.",
    stack: ["Bun", "WebRTC", "WebCodecs", "WebSocket"],
    href: "https://github.com/MarkVebeer/VibeShare",
  },
  {
    title: "ShifuBot", inks: ["bg", "fg", "accent"], theme: "shifu",
    description: "An open-source Discord bot with a web dashboard: welcome and goodbye messages with a live Discord-style preview, captcha verification, chat and voice leveling with leaderboards, counters and a searchable audit log, in English and Hungarian.",
    stack: ["Bun", "TypeScript", "discord.js", "Hono", "SQLite", "React"],
    href: "https://github.com/MarkVebeer/shifu-bot",
  },
  {
    title: "Escape Room", inks: ["bg", "fg", "accent"], theme: "escape",
    description: "A horror escape room game run from a laptop and a projector, entirely in the browser: six-channel 5.1 surround sound synthesized live, a distorted neural narrator voice reading out every puzzle, a 45-minute countdown, random jumpscares and a game master panel on a phone.",
    stack: ["JavaScript", "Web Audio", "Neural TTS"],
  },
  {
    title: "Darts-Counter", inks: ["accent", "fg", "accent-deep"], theme: "darts",
    description: "A sleek, static but fully responsive darts score tracker for 301/501 matches, with the current state saved in your own browser.",
    stack: ["HTML", "CSS", "JavaScript"],
    href: "https://github.com/MarkVebeer/Darts-Counter", live: "https://darts.markveber.hu",
  },
  {
    title: "Noise-Generator", inks: ["fg", "accent-deep", "accent"], theme: "noise",
    description: "A simple sound generator that runs in the system tray, playing a continuous tone at a configurable frequency and volume.",
    stack: ["Python", "sounddevice", "pystray"],
    href: "https://github.com/MarkVebeer/Noise-Generator",
  },
];
