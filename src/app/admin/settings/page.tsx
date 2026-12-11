import { Suspense } from "react";
import { readJSON } from "@/lib/store";
import { SETTINGS_PATH, defaultSettings, type Settings } from "@/lib/settings";
import { AdminGate, AdminLoading } from "../AdminShell";
import { SettingsForm } from "./SettingsForm";

async function Editor() {
  const s = { ...defaultSettings, ...((await readJSON<Partial<Settings>>(SETTINGS_PATH)) ?? {}) };
  return (
    <div className="max-w-3xl">
      <h1 className="font-display text-4xl font-extrabold tracking-tight">Website settings</h1>
      <p className="mt-1 text-brown">Update key content on the website without touching any code.</p>
      <SettingsForm s={s} />
    </div>
  );
}

export default function SettingsAdmin() {
  return <Suspense fallback={<AdminLoading />}><AdminGate active="/admin/settings"><Editor /></AdminGate></Suspense>;
}
