import "server-only";

/**
 * Stockage des réponses dans Supabase (table `rsvp`, voir supabase/schema.sql).
 * Variables d’environnement requises :
 *   SUPABASE_URL               ex. https://xxxx.supabase.co
 *   SUPABASE_SERVICE_ROLE_KEY  clé « service_role » (jamais exposée au navigateur)
 *   ADMIN_KEY                  mot de passe de la page /reponses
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
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return {
    endpoint: `${url.replace(/\/$/, "")}/rest/v1/rsvp`,
    headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
  };
}

export function isStoreConfigured() {
  return config() !== null;
}

export async function saveRsvp(row: RsvpRow) {
  const c = config();
  if (!c) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[rsvp] Supabase non configuré, réponse reçue :", row);
      return;
    }
    throw new Error("store-not-configured");
  }
  const res = await fetch(c.endpoint, {
    method: "POST",
    headers: { ...c.headers, Prefer: "return=minimal" },
    body: JSON.stringify(row),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`supabase ${res.status}: ${await res.text()}`);
}

export async function listRsvps(): Promise<RsvpRow[]> {
  const c = config();
  if (!c) return [];
  const res = await fetch(`${c.endpoint}?select=*&order=created_at.desc`, { headers: c.headers, cache: "no-store" });
  if (!res.ok) throw new Error(`supabase ${res.status}: ${await res.text()}`);
  return res.json();
}

export function isAdmin(key: string | null | undefined) {
  const expected = process.env.ADMIN_KEY;
  return Boolean(expected && key && key === expected);
}
