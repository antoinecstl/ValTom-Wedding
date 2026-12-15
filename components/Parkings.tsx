"use client";

import { useState } from "react";
import { chateauPosition, directionsTo, parkings } from "@/lib/content";
import { mapLayers, mapView, noParking, project, walkingRoute } from "@/lib/parking-map";

const chateau = project(chateauPosition.lat, chateauPosition.lon);
let count = 0;
const items = parkings.map((p) => ({ ...p, n: p.recommended ? 0 : ++count, ...project(p.lat, p.lon) }));
const best = items.find((p) => p.recommended)!;

export default function Parkings() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <div className="parking" id="parkings">
      <h3 className="parking-title">Où se garer</h3>

      <div className="parking-layout">
        <figure className="parking-map">
          <svg viewBox={`0 0 ${mapView.width} ${mapView.height}`} role="img" aria-labelledby="parking-map-title">
            <title id="parking-map-title">Plan des parkings de Saint-Jean-le-Thomas autour du Château Les Hauts</title>
            <defs>
              <pattern id="waves" width="28" height="14" patternUnits="userSpaceOnUse">
                <path d="M0 9 q7 -5 14 0 t14 0" fill="none" stroke="#b9d3da" strokeWidth="1.2" />
              </pattern>
              <filter id="soft" x="-50%" y="-50%" width="200%" height="200%">
                <feDropShadow dx="0" dy="2" stdDeviation="2.5" floodColor="#2c2a26" floodOpacity="0.25" />
              </filter>
            </defs>

            <rect width={mapView.width} height={mapView.height} className="m-land" />
            <path d={mapLayers.green} className="m-green" />
            <path d={mapLayers.pitch} className="m-pitch" />
            <path d={mapLayers.beach} className="m-beach" />
            <path d={mapLayers.sea} className="m-sea" />
            <path d={mapLayers.sea} fill="url(#waves)" opacity="0.7" />
            <path d={mapLayers.water} className="m-water" />
            <path d={mapLayers.buildings} className="m-building" />

            <path d={mapLayers.foot} className="m-foot" />
            <path d={mapLayers.service} className="m-service" />
            <path d={mapLayers.minor} className="m-road-casing" />
            <path d={mapLayers.main} className="m-main-casing" />
            <path d={mapLayers.minor} className="m-road" />
            <path d={mapLayers.main} className="m-main" />

            <path d={noParking} className="m-noparking" />
            <path d={walkingRoute.d} className="m-route" />

            <text x="60" y="625" className="m-sea-label">
              Baie du
              <tspan x="60" dy="1.15em">
                Mont-Saint-Michel
              </tspan>
            </text>

            {/* Château */}
            <g transform={`translate(${chateau.x} ${chateau.y})`} filter="url(#soft)">
              <g className="m-scale">
                <circle r="17" className="m-chateau" />
                <circle r="7" fill="#fff" />
                <circle r="3.5" className="m-chateau-heart" />
              </g>
            </g>
            <text x={chateau.x + 26} y={chateau.y - 16} className="m-chateau-label">
              Château Les Hauts
            </text>

            {/* Parkings */}
            {items.map((p) => (
              <a
                key={p.n}
                href={directionsTo(p.lat, p.lon)}
                target="_blank"
                rel="noreferrer"
                onMouseEnter={() => setActive(p.n)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(p.n)}
                onBlur={() => setActive(null)}
                aria-label={`Parking ${p.name}, itinéraire`}
              >
                <g
                  transform={`translate(${p.x} ${p.y})`}
                  className={`m-pin ${p.recommended ? "is-best" : ""} ${active === p.n ? "is-active" : ""}`}
                  filter="url(#soft)"
                >
                  <g className="m-scale">
                    <circle r={p.recommended ? 21 : 15} />
                    <text dy="0.35em">{p.recommended ? "P" : p.n}</text>
                  </g>
                </g>
              </a>
            ))}
          </svg>
          <figcaption>
            <span className="legend">
              <i className="lg-route" /> Chemin à pied depuis le parking conseillé
            </span>
            <span className="legend">
              <i className="lg-forbidden" /> Stationnement interdit
            </span>
            <span className="credit">© contributeurs OpenStreetMap</span>
          </figcaption>
        </figure>

        <div className="parking-side">
          <article
            className={`parking-best ${active === best.n ? "is-active" : ""}`}
            onMouseEnter={() => setActive(best.n)}
            onMouseLeave={() => setActive(null)}
          >
            <span className="parking-badge">Notre conseil · le plus grand</span>
            <h4>Parking du centre-bourg</h4>
            <p className="parking-meta">
              {best.spots} places environ · La Bunelle, terrain multisport
            </p>
            <p>
              Suivez le panneau « P Centre bourg », puis le chemin des Grézeaux. Du parking, remontez à pied jusqu’au château
              en quelques minutes.
            </p>
            <a className="button button-small" href={directionsTo(best.lat, best.lon)} target="_blank" rel="noreferrer">
              Itinéraire ↗
            </a>
          </article>

          <ul className="parking-list">
            {items
              .filter((p) => !p.recommended)
              .map((p) => (
                <li key={p.n}>
                  <a
                    href={directionsTo(p.lat, p.lon)}
                    target="_blank"
                    rel="noreferrer"
                    className={active === p.n ? "is-active" : undefined}
                    onMouseEnter={() => setActive(p.n)}
                    onMouseLeave={() => setActive(null)}
                    onFocus={() => setActive(p.n)}
                    onBlur={() => setActive(null)}
                  >
                    <span className="parking-num">{p.n}</span>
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
        <strong>Stationnement interdit</strong> chemin du Vieux Château et devant la salle Auriac, aux abords du château.
      </p>
    </div>
  );
}
