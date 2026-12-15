import json, math, heapq, sys
D = sys.argv[1]; OUT = sys.argv[2]
LON0, LON1, LAT0, LAT1 = -1.5335, -1.5085, 48.7212, 48.7338
W = 1000
K = W / ((LON1 - LON0) * math.cos(math.radians(48.73)))
H = round((LAT1 - LAT0) * K)
COS = math.cos(math.radians(48.73))
def P(lat, lon): return ((lon - LON0) * COS * K, (LAT1 - lat) * K)
def inside(pts, m=0.003): return any(LAT0-m <= p['lat'] <= LAT1+m and LON0-m <= p['lon'] <= LON1+m for p in pts)
def d_of(pts, close=False):
    s = "M" + "L".join(f"{x:.1f} {y:.1f}" for x, y in (P(p['lat'], p['lon']) for p in pts))
    return s + ("Z" if close else "")
roads = json.load(open(f"{D}/roads.json"))['elements']
nature = json.load(open(f"{D}/nature.json"))['elements']
blds = json.load(open(f"{D}/buildings.json"))['elements']

out = {"main": [], "minor": [], "service": [], "foot": [], "green": [], "water": [], "beach": [], "buildings": [], "pitch": []}
for e in roads:
    g = e.get('geometry'); h = e['tags']['highway']
    if not g or not inside(g): continue
    if h in ('primary', 'secondary', 'tertiary'): out['main'].append(d_of(g))
    elif h in ('residential', 'unclassified', 'living_street', 'road', 'pedestrian'): out['minor'].append(d_of(g))
    elif h == 'service': out['service'].append(d_of(g))
    elif h in ('footway', 'path', 'steps', 'track', 'bridleway'): out['foot'].append(d_of(g))
coast = []
for e in nature:
    g = e.get('geometry'); t = e.get('tags', {})
    if not g or not inside(g): continue
    closed = g[0] == g[-1]
    if t.get('natural') == 'coastline': coast.append(g); continue
    if t.get('natural') in ('beach', 'sand'): out['beach'].append(d_of(g, True))
    elif t.get('natural') == 'water' or t.get('leisure') == 'swimming_pool': out['water'].append(d_of(g, True))
    elif t.get('landuse') in ('forest', 'meadow', 'grass', 'orchard') or t.get('natural') in ('heath', 'grassland', 'scrub', 'wood') or t.get('leisure') in ('garden', 'park'):
        if closed: out['green'].append(d_of(g, True))
    elif t.get('leisure') == 'pitch' and closed: out['pitch'].append(d_of(g, True))
for e in blds:
    g = e.get('geometry')
    if g and inside(g, 0.0005) and g[0] == g[-1]: out['buildings'].append(d_of(g, True))

# Sea: chain coastline ways, then close on the west side of the frame
chain = coast[0][:]
rest = coast[1:]
while rest:
    for i, w in enumerate(rest):
        if w[0] == chain[-1]: chain += w[1:]; rest.pop(i); break
        if w[-1] == chain[0]: chain = w[:-1] + chain; rest.pop(i); break
    else: break
pts = [P(p['lat'], p['lon']) for p in chain]
print("coast from", pts[0], "to", pts[-1], file=sys.stderr)
# OSM coastline: land on the left. Close via far west corners.
far = -2000
sea = pts + [(far, pts[-1][1]), (far, pts[0][1])]
sea_d = "M" + "L".join(f"{x:.1f} {y:.1f}" for x, y in sea) + "Z"

# Walking route: Dijkstra on walkable ways
WALK = {'residential','unclassified','living_street','road','pedestrian','service','footway','path','steps','tertiary','secondary','primary','track'}
adj = {}
def key(p): return (round(p['lat'], 7), round(p['lon'], 7))
def dist(a, b):
    return math.hypot((a[0]-b[0]) * 111200, (a[1]-b[1]) * 111200 * COS)
for e in roads:
    if e['tags']['highway'] not in WALK or e['tags'].get('access') in ('private', 'no') or 'geometry' not in e: continue
    g = [key(p) for p in e['geometry']]
    for a, b in zip(g, g[1:]):
        adj.setdefault(a, []).append(b); adj.setdefault(b, []).append(a)
def nearest(lat, lon): return min(adj, key=lambda n: dist(n, (lat, lon)))
def route(a, b):
    s, t = nearest(*a), nearest(*b)
    q = [(0, s)]; prev = {s: None}; best = {s: 0}
    while q:
        c, n = heapq.heappop(q)
        if n == t: break
        if c > best[n]: continue
        for m in adj[n]:
            nc = c + dist(n, m)
            if nc < best.get(m, 1e18): best[m] = nc; prev[m] = n; heapq.heappush(q, (nc, m))
    path = []; n = t
    while n: path.append(n); n = prev[n]
    return path[::-1], best[t]
CHATEAU = (48.73158, -1.52021)
BEST = (48.72895, -1.52300)
r, length = route(BEST, CHATEAU)
print("route length m", round(length), file=sys.stderr)
route_d = "M" + "L".join(f"{x:.1f} {y:.1f}" for x, y in (P(a, b) for a, b in r))

ts = f"""// Fichier généré à partir des données OpenStreetMap (© contributeurs OpenStreetMap, licence ODbL).
// Ne pas modifier à la main.

export const mapView = {{ width: {W}, height: {H}, lon0: {LON0}, lat1: {LAT1}, k: {K:.4f}, cos: {COS:.6f} }};

/** Projette une coordonnée GPS dans le repère de la carte. */
export function project(lat: number, lon: number) {{
  return {{ x: (lon - mapView.lon0) * mapView.cos * mapView.k, y: (mapView.lat1 - lat) * mapView.k }};
}}

export const mapLayers = {{
  sea: {json.dumps(sea_d)},
  beach: {json.dumps(''.join(out['beach']))},
  green: {json.dumps(''.join(out['green']))},
  water: {json.dumps(''.join(out['water']))},
  pitch: {json.dumps(''.join(out['pitch']))},
  buildings: {json.dumps(''.join(out['buildings']))},
  foot: {json.dumps(''.join(out['foot']))},
  service: {json.dumps(''.join(out['service']))},
  minor: {json.dumps(''.join(out['minor']))},
  main: {json.dumps(''.join(out['main']))},
}};

/** Chemin du Vieux Château : stationnement interdit. */
export const noParking = {json.dumps(''.join(d_of(e['geometry']) for e in roads if e['tags'].get('name') == 'Chemin du Vieux Château' and 'geometry' in e))};

/** Itinéraire à pied du parking conseillé jusqu’au château. */
export const walkingRoute = {{ d: {json.dumps(route_d)}, meters: {round(length)} }};
"""
open(OUT, "w").write(ts)
print("written", OUT, len(ts), "bytes; H =", H, file=sys.stderr)
