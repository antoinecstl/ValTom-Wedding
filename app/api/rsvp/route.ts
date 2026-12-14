import { NextResponse, type NextRequest } from "next/server";
import { diets as allowedDiets, rsvpEvents } from "@/lib/content";
import { isAdmin, listRsvps, saveRsvp, type RsvpRow } from "@/lib/rsvp-store";

const str = (v: unknown, max = 500) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const int = (v: unknown, min: number, max: number) => {
  const n = Math.round(Number(v));
  return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : min;
};

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }

  // Pot de miel : les robots remplissent ce champ caché
  if (str(body.website)) return NextResponse.json({ ok: true });

  const name = str(body.name, 120);
  if (!name) return NextResponse.json({ error: "Merci d’indiquer votre prénom et votre nom." }, { status: 400 });

  const attending = body.attending === true;
  const validEvents = rsvpEvents.map((e) => e.key as string);
  const events = Array.isArray(body.events) ? body.events.filter((e): e is string => validEvents.includes(e as string)) : [];
  if (attending && events.length === 0) {
    return NextResponse.json({ error: "Indiquez au moins un moment auquel vous êtes invité(e)." }, { status: 400 });
  }

  const row: RsvpRow = {
    name,
    email: str(body.email, 200),
    phone: str(body.phone, 40),
    attending,
    events: attending ? events : [],
    adults: attending ? int(body.adults, 1, 10) : 0,
    children: attending ? int(body.children, 0, 10) : 0,
    guest_names: str(body.guest_names),
    allergies: attending ? str(body.allergies) : "",
    diets: attending && Array.isArray(body.diets) ? body.diets.filter((d): d is string => allowedDiets.includes(d as string)) : [],
    diet_details: str(body.diet_details),
    message: str(body.message, 2000),
  };

  try {
    await saveRsvp(row);
  } catch (err) {
    console.error("[rsvp]", err);
    return NextResponse.json(
      { error: "Votre réponse n’a pas pu être enregistrée. Réessayez dans un instant ou contactez-nous directement." },
      { status: 503 },
    );
  }
  return NextResponse.json({ ok: true });
}

/** Export CSV des réponses : /api/rsvp?cle=VOTRE_ADMIN_KEY */
export async function GET(req: NextRequest) {
  if (!isAdmin(req.nextUrl.searchParams.get("cle"))) {
    return NextResponse.json({ error: "Accès refusé." }, { status: 401 });
  }
  const rows = await listRsvps();
  const label = (k: string) => rsvpEvents.find((e) => e.key === k)?.label ?? k;
  const header = [
    "Date", "Nom", "E-mail", "Téléphone", "Présent", "Moments", "Adultes", "Enfants",
    "Accompagnants", "Allergies", "Régimes", "Précisions régime", "Message",
  ];
  const esc = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const lines = rows.map((r) =>
    [
      r.created_at ? new Date(r.created_at).toLocaleString("fr-FR", { timeZone: "Europe/Paris" }) : "",
      r.name, r.email, r.phone, r.attending ? "Oui" : "Non", r.events.map(label).join(" + "),
      r.adults, r.children, r.guest_names, r.allergies, r.diets.join(", "), r.diet_details, r.message,
    ].map(esc).join(";"),
  );
  const csv = "﻿" + [header.map(esc).join(";"), ...lines].join("\r\n");
  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="reponses-mariage.csv"',
    },
  });
}
