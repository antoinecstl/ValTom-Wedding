import type { Metadata } from "next";
import { rsvpEvents } from "@/lib/content";
import { isAdmin, isStoreConfigured, listRsvps } from "@/lib/rsvp-store";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Réponses | Valentine & Thomas", robots: { index: false, follow: false } };

export default async function Responses({ searchParams }: { searchParams: Promise<{ cle?: string }> }) {
  const { cle } = await searchParams;

  if (!isAdmin(cle)) {
    return (
      <main className="admin">
        <h1>Réponses des invités</h1>
        <form className="admin-login">
          <label>
            Mot de passe
            <input type="password" name="cle" autoFocus />
          </label>
          <button className="button button-primary">Voir les réponses</button>
        </form>
      </main>
    );
  }

  const rows = await listRsvps();
  const yes = rows.filter((r) => r.attending);
  const count = (k: string) => yes.filter((r) => r.events.includes(k)).reduce((a, r) => a + r.adults + r.children, 0);
  const label = (k: string) => rsvpEvents.find((e) => e.key === k)?.label ?? k;

  return (
    <main className="admin">
      <h1>Réponses des invités</h1>
      {!isStoreConfigured() ? (
        <p className="form-error">Le Google Sheet n’est pas configuré : aucune réponse ne peut être enregistrée.</p>
      ) : null}
      <div className="admin-stats">
        <div><strong>{rows.length}</strong><span>réponses</span></div>
        <div><strong>{yes.reduce((a, r) => a + r.adults + r.children, 0)}</strong><span>personnes présentes</span></div>
        {rsvpEvents.map((e) => (
          <div key={e.key}><strong>{count(e.key)}</strong><span>{e.label}</span></div>
        ))}
        <div><strong>{rows.length - yes.length}</strong><span>absents</span></div>
      </div>
      <a className="button button-ghost" href={`/api/rsvp?cle=${encodeURIComponent(cle ?? "")}`}>
        Télécharger en CSV (Excel)
      </a>
      <div className="lodging-table-wrap">
        <table className="lodging-table admin-table">
          <thead>
            <tr>
              <th>Nom</th><th>Présent</th><th>Moments</th><th>Pers.</th><th>Accompagnants</th>
              <th>Allergies</th><th>Régimes</th><th>Message</th><th>Contact</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id}>
                <td>{r.name}</td>
                <td>{r.attending ? "Oui" : "Non"}</td>
                <td>{r.events.map(label).join(", ")}</td>
                <td>{r.attending ? `${r.adults} + ${r.children} enf.` : "—"}</td>
                <td>{r.guest_names}</td>
                <td>{r.allergies}</td>
                <td>{[r.diets.join(", "), r.diet_details].filter(Boolean).join(" · ")}</td>
                <td>{r.message}</td>
                <td>{[r.email, r.phone].filter(Boolean).join(" · ")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
