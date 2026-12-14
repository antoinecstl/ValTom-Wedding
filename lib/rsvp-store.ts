import "server-only";

/**
 * Stockage des réponses dans un Google Sheet (voir google-sheet/Code.gs).
 * Variables d’environnement :
 *   SHEET_WEBHOOK_URL  URL de l’application Web Apps Script (…/exec)
 *   SHEET_SECRET       même valeur que SECRET dans le script
 *   ADMIN_KEY          mot de passe de la page /reponses
 */

export type RsvpRow = {
  id?: string;
  created_at?: string;
  name: string;
  email: string;
  phone: string;
  attending: boolean;
  events: string[];
  adults: number;
  children: number;
  guest_names: string;
  allergies: string;
  diets: string[];
  diet_details: string;
  message: string;
};

function config() {
  const url = process.env.SHEET_WEBHOOK_URL;
  const secret = process.env.SHEET_SECRET;
  return url && secret ? { url, secret } : null;
}

export function isStoreConfigured() {
  return config() !== null;
}

export async function saveRsvp(row: RsvpRow) {
  const c = config();
  if (!c) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[rsvp] Google Sheet non configuré, réponse reçue :", row);
      return;
    }
    throw new Error("store-not-configured");
  }
  const res = await fetch(c.url, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ secret: c.secret, row }),
    cache: "no-store",
  });
  const data = await res.json().catch(() => null);
  if (!res.ok || !data?.ok) throw new Error(`sheet ${res.status}: ${JSON.stringify(data)}`);
}

export async function listRsvps(): Promise<RsvpRow[]> {
  const c = config();
  if (!c) return [];
  const res = await fetch(`${c.url}?secret=${encodeURIComponent(c.secret)}`, { cache: "no-store" });
  const data = await res.json().catch(() => null);
  if (!res.ok || !data?.ok) throw new Error(`sheet ${res.status}: ${JSON.stringify(data)}`);
  return data.rows;
}

export function isAdmin(key: string | null | undefined) {
  const expected = process.env.ADMIN_KEY;
  return Boolean(expected && key && key === expected);
}
