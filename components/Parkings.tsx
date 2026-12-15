import { mapsSearch, parkings } from "@/lib/content";



export default function Parkings() {
  const best = parkings.find((p) => p.recommended)!;
  const others = parkings.filter((p) => !p.recommended);

  return (
    <div className="parking" id="parkings">
      <h3 className="parking-title">Où se garer</h3>

      <div className="parking-grid">
        <article className="parking-best">
          <span className="parking-badge">Notre conseil · le plus grand</span>
          <h4>Parking {best.name}</h4>
          <p className="parking-meta">
            {best.spots} places environ · 5 min à pied du château
          </p>
          <ol className="parking-steps">
            <li>
              <strong>En voiture :</strong> suivez le panneau « P Centre bourg », puis le chemin des Grézeaux jusqu’au
              terrain multisport.
            </li>
            <li>
              <strong>À pied :</strong> remontez tout droit jusqu’à l’entrée du château.
            </li>
          </ol>
          <a className="button button-small" href={mapsSearch(best.street)} target="_blank" rel="noreferrer">
            Itinéraire ↗
          </a>
        </article>

        <div className="parking-list">
          <p className="parking-list-head">Les autres parkings du village</p>
          <ul>
            {others.map((p) => (
              <li key={p.name}>
                <a href={mapsSearch(p.street)} target="_blank" rel="noreferrer">
                  <span className="parking-name">
                    {p.name}
                    <span className="parking-hint">{p.hint}</span>
                  </span>
                  <span className="parking-figures">
                    <span>{p.distance} m</span>
                    <span>{p.spots} pl.</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="parking-warning">
        <strong>Stationnement interdit</strong> chemin du Vieux Château et devant la salle Auriac, juste à côté du château.
      </p>
    </div>
  );
}
