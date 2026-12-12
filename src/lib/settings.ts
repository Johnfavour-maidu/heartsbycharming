import { cacheLife, cacheTag } from "next/cache";
import { impact, teenTestimonials, supporterTestimonials, upcomingEvent } from "@/content/site";
import { readJSON } from "@/lib/store";

export type Settings = {
  announcement: { text: string; linkText: string; href: string };
  event: { name: string; date: string; venue: string };
  impact: { value: number; suffix: string; label: string }[];
  impactIsSample: boolean;
  teenTestimonials: { quote: string; who: string; context: string; sample: boolean }[];
  supporterTestimonials: { quote: string; who: string; sample: boolean }[];
};

export const defaultSettings: Settings = {
  announcement: { text: `${upcomingEvent.name} is coming soon`, linkText: "find out more", href: "/programmes/teens-in-focus" },
  event: { name: upcomingEvent.name, date: upcomingEvent.date, venue: upcomingEvent.venue },
  impact,
  impactIsSample: true,
  teenTestimonials: teenTestimonials.map((t) => ({ ...t, sample: true })),
  supporterTestimonials: supporterTestimonials.map((t) => ({ ...t, sample: true })),
};

export const SETTINGS_PATH = "settings/site.json";

export async function getSettings(): Promise<Settings> {
  "use cache";
  cacheTag("settings");
  cacheLife("max");
  try {
    const saved = await readJSON<Partial<Settings>>(SETTINGS_PATH);
    return normalizeSettings(saved);
  } catch {
    return defaultSettings;
  }
}

export function normalizeSettings(saved: Partial<Settings> | null): Settings {
  const merged = { ...defaultSettings, ...(saved ?? {}) };
  // One-off: the next edition moved from 2026 to 2027.
  const bump = (t: string) => t.replace(/Teens in Focus 2026/g, "Teens in Focus 2027");
  merged.announcement = { ...merged.announcement, text: bump(merged.announcement.text) };
  merged.event = { ...merged.event, name: bump(merged.event.name) };
  return merged;
}
