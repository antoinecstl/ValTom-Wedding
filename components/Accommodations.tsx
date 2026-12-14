"use client";

import { useMemo, useState } from "react";
import type { Accommodation, AccommodationType } from "@/lib/content";

const filters: ("Tous" | AccommodationType)[] = ["Tous", "B&B / Hôtel", "Gîte", "Camping"];

function walk(distance: number | null) {
  if (distance === null) return "—";
  if (distance === 0) return "Sur place";
  const minutes = Math.max(1, Math.round(distance / 72));
  const d = distance >= 1000 ? `${(distance / 1000).toLocaleString("fr-FR")} km` : `${distance} m`;
  return `${d} · ${minutes} min`;
}

function host(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export default function Accommodations({ items }: { items: Accommodation[] }) {
  const [filter, setFilter] = useState<(typeof filters)[number]>("Tous");

  const totals = useMemo(() => {
    const sum = (t?: AccommodationType) =>
      items.filter((i) => !t || i.type === t).reduce((acc, i) => acc + (i.capacity ?? 0), 0);
    return { all: sum(), bnb: sum("B&B / Hôtel"), gite: sum("Gîte"), camping: sum("Camping") };
  }, [items]);

  const rows = useMemo(
    () =>
      items
        .filter((i) => filter === "Tous" || i.type === filter)
        .sort((a, b) => (a.distance ?? Infinity) - (b.distance ?? Infinity)),
    [items, filter],
  );

  return (
    <div className="lodging">
      <div className="lodging-stats">
        <div>
          <strong>{totals.all}</strong>
          <span>couchages au total</span>
        </div>
        <div>
          <strong>{totals.bnb}</strong>
          <span>en B&B et hôtels</span>
        </div>
        <div>
          <strong>{totals.gite}</strong>
          <span>en gîtes</span>
        </div>
        <div>
          <strong>{totals.camping}</strong>
          <span>au camping</span>
        </div>
      </div>

      <div className="lodging-filters" role="tablist" aria-label="Type d’hébergement">
        {filters.map((f) => (
          <button
            key={f}
            role="tab"
            aria-selected={filter === f}
            className={filter === f ? "chip chip-active" : "chip"}
            onClick={() => setFilter(f)}
          >
            {f === "Tous" ? "Tous" : f === "B&B / Hôtel" ? "B&B & hôtels" : f === "Gîte" ? "Gîtes" : "Camping"}
          </button>
        ))}
      </div>

      <div className="lodging-table-wrap">
        <table className="lodging-table">
          <thead>
            <tr>
              <th scope="col">Hébergement</th>
              <th scope="col">Type</th>
              <th scope="col">À pied du château</th>
              <th scope="col" className="num">Couchages</th>
              <th scope="col">
                <span className="sr-only">Lien</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((item) => (
              <tr key={item.name} className={item.distance === 0 ? "is-onsite" : undefined}>
                <td data-label="Hébergement">
                  <span className="lodging-name">{item.name}</span>
                  {item.note ? <span className="lodging-note">{item.note}</span> : null}
                </td>
                <td data-label="Type">
                  <span className={`type type-${item.type === "Gîte" ? "gite" : item.type === "Camping" ? "camping" : "bnb"}`}>
                    {item.type}
                  </span>
                </td>
                <td data-label="À pied">{walk(item.distance)}</td>
                <td data-label="Couchages" className="num">
                  {item.capacity ?? "Variable"}
                  {item.capacity ? <span className="unit"> pers.</span> : null}
                </td>
                <td className="lodging-link">
                  <a href={item.url} target="_blank" rel="noreferrer" aria-label={`Voir ${item.name} sur ${host(item.url)}`}>
                    {item.distance === null ? "Voir" : "Réserver"} <span aria-hidden>↗</span>
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
