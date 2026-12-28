import { useLang } from "../i18n.jsx";
import { PLACES, ROUTE_MAPS } from "../data.js";

// Projection équirectangulaire ajustée à la latitude de Madagascar (~19° S).
const K = 48;
const OX = 45;
const OY = 25;
const COS = 0.9455;
const pt = (lon, lat) => [OX + (lon - 43) * COS * K, OY + (-11.8 - lat) * K];

// Littoral de Madagascar (lon, lat), du cap d’Ambre vers le sud par l’Est, puis retour par l’Ouest.
const COAST = [
  [49.3, -12.25], [49.58, -12.38], [49.8, -12.62], [49.72, -13.05],
  [49.45, -13.35], [49.4, -13.75], [49.55, -14.2], [49.45, -14.65],
  [49.55, -15.1], [49.9, -15.4], [49.65, -15.95], [49.45, -16.45],
  [49.4, -16.95], [49.35, -17.55], [49.41, -18.15], [49.35, -18.7],
  [49.25, -19.25], [49.1, -19.8], [48.85, -20.35], [48.75, -20.9],
  [48.35, -21.2], [48.25, -21.8], [48.05, -22.4], [47.85, -23.0],
  [47.6, -23.6], [47.4, -24.15], [47.05, -24.7], [47.0, -25.05],
  [46.6, -25.2], [46.2, -25.35], [45.6, -25.55], [45.16, -25.6],
  [44.75, -25.4], [44.3, -25.1], [43.95, -24.65], [43.62, -24.1],
  [43.35, -23.45], [43.4, -22.8], [43.55, -22.2], [43.8, -21.6],
  [44.05, -21.0], [44.28, -20.28], [44.45, -19.6], [44.55, -18.95],
  [44.05, -18.05], [44.35, -17.4], [44.5, -16.75], [45.2, -16.2],
  [46.0, -15.9], [46.32, -15.72], [46.55, -15.25], [47.2, -14.9],
  [47.85, -14.55], [48.3, -14.1], [48.65, -13.55], [49.0, -13.1],
  [49.15, -12.7],
];

const ISLANDS = [
  [[49.22, -13.28], [49.32, -13.22], [49.42, -13.27], [49.44, -13.38], [49.34, -13.45], [49.23, -13.39]],
  [[49.76, -16.35], [49.83, -16.4], [49.85, -16.85], [49.81, -17.28], [49.75, -17.24], [49.73, -16.8]],
  [[49.35, -13.44], [49.39, -13.43], [49.4, -13.48], [49.36, -13.49]],
];

const smoothClosed = (coords) => {
  const p = coords.map(([lo, la]) => pt(lo, la));
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const start = mid(p[p.length - 1], p[0]);
  let d = `M ${start[0].toFixed(1)} ${start[1].toFixed(1)}`;
  for (let i = 0; i < p.length; i++) {
    const m = mid(p[i], p[(i + 1) % p.length]);
    d += ` Q ${p[i][0].toFixed(1)} ${p[i][1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}`;
  }
  return `${d} Z`;
};

const LAND = smoothClosed(COAST);
const ISLAND_PATHS = ISLANDS.map(smoothClosed);

const qPoint = (a, c, b, t) => [
  (1 - t) ** 2 * a[0] + 2 * (1 - t) * t * c[0] + t ** 2 * b[0],
  (1 - t) ** 2 * a[1] + 2 * (1 - t) * t * c[1] + t ** 2 * b[1],
];
const qAngle = (a, c, b, t) =>
  (Math.atan2(
    2 * (1 - t) * (c[1] - a[1]) + 2 * t * (b[1] - c[1]),
    2 * (1 - t) * (c[0] - a[0]) + 2 * t * (b[0] - c[0])
  ) * 180) / Math.PI;

const MODE_COLOR = {
  route: "var(--laterite)",
  piste: "var(--laterite)",
  transfert: "var(--laterite)",
  vol: "#f0a48c",
  bateau: "var(--lagoon)",
  pirogue: "var(--lagoon)",
};
const MODES = ["route", "piste", "vol", "bateau", "pirogue"];
const ArrowIcon = ({ mode }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {mode === "vol" ? (
      <path d="M3 11l18-7-5 17-4-6-6 2 2-5z" />
    ) : mode === "bateau" || mode === "pirogue" ? (
      <><path d="M3 16h18l-3 4H6l-3-4zM12 3v13M12 5l6 7h-6" /></>
    ) : (
      <>
        <path d="M4 15l1.4-4a2 2 0 0 1 1.9-1.5h9.4A2 2 0 0 1 18.6 11L20 15M4 15h16v3H4z" />
        <circle cx="7.5" cy="18" r="1.4" />
        <circle cx="16.5" cy="18" r="1.4" />
      </>
    )}
  </svg>
);

const badgeWidth = (text, size = 10.5) => Math.max(46, text.length * size * 0.58 + 18);

export default function RouteMap({ circuit }) {
  const { t } = useLang();
  const map = ROUTE_MAPS[circuit[0]];
  if (!map) return null;
  const [name, , , , offer] = circuit;

  const legs = map.legs.map(([from, to, time, km, mode, note], i) => {
    const a = pt(PLACES[from][1], PLACES[from][2]);
    const b = pt(PLACES[to][1], PLACES[to][2]);
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;
    const hasReverse = map.legs.some((l, j) => j !== i && l[0] === to && l[1] === from);
    const sign = hasReverse ? 1 : i % 2 ? -1 : 1;
    const bend = Math.min(32, len * 0.2) * sign;
    const c = [(a[0] + b[0]) / 2 + nx * bend, (a[1] + b[1]) / 2 + ny * bend];
    const mid = qPoint(a, c, b, 0.5);
    const arrow = qPoint(a, c, b, 0.62);
    const pill = [
      Math.max(32, Math.min(428, mid[0] + nx * sign * (Math.abs(bend) + 16))),
      Math.max(24, Math.min(696, mid[1] + ny * sign * (Math.abs(bend) + 16))),
    ];
    return {
      from, to, time, km, mode, note,
      d: `M ${a[0].toFixed(1)} ${a[1].toFixed(1)} Q ${c[0].toFixed(1)} ${c[1].toFixed(1)} ${b[0].toFixed(1)} ${b[1].toFixed(1)}`,
      arrow, angle: qAngle(a, c, b, 0.62), pill,
      color: MODE_COLOR[mode] || "var(--laterite)",
    };
  });

  const keys = [legs[0].from, ...legs.map((l) => l.to)].filter(
    (k, i, arr) => i === 0 || k !== arr[i - 1]
  );
  const isLoop = keys[0] === keys[keys.length - 1];
  const startKey = keys[0];
  const endKey = isLoop ? keys[0] : keys[keys.length - 1];
  const usedModes = [...new Set(legs.map((l) => l.mode))];

  // Placement intelligent des étiquettes pour éviter les chevauchements.
  const boxes = [];
  const overlaps = (b) => boxes.some((o) => b[0] < o[2] && b[2] > o[0] && b[1] < o[3] && b[3] > o[1]);
  const place = (b) => { boxes.push(b); return true; };
  const placedPts = [];
  const stops = keys.map((key, idx) => {
    const [label, lon, lat] = PLACES[key];
    const [x, y] = pt(lon, lat);
    const isStart = idx === 0;
    const isEnd = idx === keys.length - 1;
    const special = (isStart || isEnd) && !isLoop;
    const both = isLoop && isStart;
    const tooClose = !special && !both && placedPts.some(([px, py]) => Math.hypot(x - px, y - py) < 15);
    if (!tooClose) placedPts.push([x, y]);
    const left = x > 285;
    const w = badgeWidth(special ? `${isStart ? t("Départ") : t("Arrivée")} · ${t(label)}` : both ? `${t("Départ")} / ${t("Arrivée")} · ${t(label)}` : t(label));
    const bx = Math.max(8, Math.min(452 - w, left ? x - w - 10 : x + 10));
    const by = Math.max(10, Math.min(698, y - 11));
    const box = [bx, by, bx + w, by + 22];
    const showLabel = !tooClose && (special || both || !overlaps(box));
    if (showLabel) place(box);
    return { key, label: t(label), x, y, idx, isStart, isEnd, special, both, tooClose, showLabel, left, w, bx, by };
  });

  return (
    <div className="route-map">
      <div className="route-map-head">
        <h3>{t("Carte du trajet")}</h3>
        <span className="route-map-days">{t(offer.duration)}</span>
      </div>

      <div className="route-map-grid">
        <div className="route-map-canvas">
          <svg
            viewBox="0 0 460 720"
            role="img"
            aria-label={`${t("Carte du trajet")} : ${t(name)} — ${t("Départ")} ${t(PLACES[startKey][0])}, ${t("Arrivée")} ${t(PLACES[endKey][0])}`}
          >
            <defs>
              <linearGradient id="mapSea" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#0c4149" />
                <stop offset="55%" stopColor="#115b63" />
                <stop offset="100%" stopColor="#0a3840" />
              </linearGradient>
              <linearGradient id="mapLand" x1="0" y1="0" x2="0.8" y2="1">
                <stop offset="0%" stopColor="#f6ebd4" />
                <stop offset="100%" stopColor="#e2cca4" />
              </linearGradient>
              <filter id="mapGlow" x="-30%" y="-30%" width="160%" height="160%">
                <feDropShadow dx="0" dy="1" stdDeviation="2" floodColor="#09292f" floodOpacity=".35" />
              </filter>
            </defs>

            <rect width="460" height="720" fill="url(#mapSea)" />
            {[36, 100, 164, 228, 292, 356, 420, 484, 548, 612, 676].map((y) => (
              <line key={`h${y}`} x1="0" y1={y} x2="460" y2={y} stroke="#fff" strokeOpacity=".055" />
            ))}
            {[45, 100, 155, 210, 265, 320, 375, 430].map((x) => (
              <line key={`v${x}`} x1={x} y1="0" x2={x} y2="720" stroke="#fff" strokeOpacity=".055" />
            ))}

            <text x="34" y="430" className="map-sea-label" transform="rotate(-90 34 430)">{t("Canal de Mozambique")}</text>
            <text x="426" y="370" className="map-sea-label" transform="rotate(90 426 370)">{t("Océan Indien")}</text>

            <g className="map-island-land" filter="url(#mapGlow)">
              <path d={LAND} fill="url(#mapLand)" stroke="#8ab8b3" strokeWidth="1.6" />
              {ISLAND_PATHS.map((d, i) => (
                <path key={i} d={d} fill="url(#mapLand)" stroke="#8ab8b3" strokeWidth="1.1" />
              ))}
            </g>
            <ellipse cx="255" cy="315" rx="36" ry="120" fill="#cbb187" opacity=".22" />
            <ellipse cx="242" cy="490" rx="28" ry="95" fill="#cbb187" opacity=".16" />
            <path d={LAND} fill="none" stroke="#fff" strokeOpacity=".4" strokeWidth=".7" />

            {Object.entries(PLACES).map(([key, [, lon, lat]]) => {
              if (keys.includes(key)) return null;
              const [x, y] = pt(lon, lat);
              return <circle key={key} cx={x} cy={y} r="2" fill="#5f8a89" opacity=".75" />;
            })}

            {legs.map((l, i) => (
              <g key={i} className="route-leg-group" style={{ "--leg-delay": `${0.12 + i * 0.24}s` }}>
                <path d={l.d} fill="none" stroke="#0d3b42" strokeOpacity=".35" strokeWidth="7" strokeLinecap="round" />
                <path d={l.d} fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="4.4" strokeLinecap="round" />
                <path
                  className="route-leg-line"
                  d={l.d}
                  pathLength="1"
                  fill="none"
                  stroke={l.color}
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <g className="route-leg-mark" transform={`translate(${l.arrow[0].toFixed(1)} ${l.arrow[1].toFixed(1)}) rotate(${l.angle.toFixed(1)})`}>
                  <path d="M 5 0 L -4 -4 L -2 0 L -4 4 Z" fill={l.color} stroke="#fff" strokeWidth=".8" />
                </g>
                <g className="route-leg-mark" transform={`translate(${l.pill[0].toFixed(1)} ${l.pill[1].toFixed(1)})`}>
                  <rect x={-badgeWidth(l.time, 9.5) / 2} y="-11" width={badgeWidth(l.time, 9.5)} height="22" rx="11" fill="#fff" stroke={l.color} strokeWidth="1.2" filter="url(#mapGlow)" />
                  <text y="3.8" textAnchor="middle" className="map-leg-time">{l.time}</text>
                </g>
              </g>
            ))}

            {stops.filter((s) => !s.tooClose).map((s) => (
              <g key={s.key}>
                {s.both ? (
                  <>
                    <circle cx={s.x} cy={s.y} r="9" fill="var(--lagoon)" stroke="#fff" strokeWidth="2.4" />
                    <circle cx={s.x} cy={s.y} r="3.4" fill="var(--laterite)" />
                  </>
                ) : s.special ? (
                  <circle cx={s.x} cy={s.y} r="8" fill={s.isStart ? "var(--lagoon)" : "var(--laterite)"} stroke="#fff" strokeWidth="2.4" />
                ) : (
                  <>
                    <circle cx={s.x} cy={s.y} r="7.5" fill="#fff" stroke="var(--sea)" strokeWidth="2" />
                    <text x={s.x} y={s.y + 3.2} textAnchor="middle" className="map-stop-num">{s.idx}</text>
                  </>
                )}
                {s.showLabel && (
                  <g filter="url(#mapGlow)">
                    <rect x={s.bx} y={s.by} width={s.w} height="22" rx="11" fill={s.special || s.both ? (s.isStart || s.both ? "var(--lagoon)" : "var(--laterite)") : "#0d3b42"} fillOpacity={s.special || s.both ? ".95" : ".88"} />
                    <text x={s.bx + s.w / 2} y={s.by + 14.5} textAnchor="middle" className="map-stop-label">
                      {s.special
                        ? `${s.isStart ? t("Départ") : t("Arrivée")} · ${s.label}`
                        : s.both
                          ? `${t("Départ")} / ${t("Arrivée")} · ${s.label}`
                          : s.label}
                    </text>
                  </g>
                )}
              </g>
            ))}

            <g className="map-compass" transform="translate(418 52)">
              <circle r="18" fill="#0a3840" fillOpacity=".7" stroke="#fff" strokeOpacity=".35" />
              <path d="M 0 -13 L 4 2 L 0 -1 L -4 2 Z" fill="#f0a48c" />
              <path d="M 0 13 L 4 -2 L 0 1 L -4 -2 Z" fill="#fff" fillOpacity=".55" />
              <text y="-22" textAnchor="middle" className="map-compass-n">N</text>
            </g>
            <g transform="translate(22 46)">
              <line x1="0" y1="0" x2="86" y2="0" stroke="#fff" strokeWidth="2" />
              <line x1="0" y1="-4" x2="0" y2="4" stroke="#fff" strokeWidth="1.5" />
              <line x1="86" y1="-4" x2="86" y2="4" stroke="#fff" strokeWidth="1.5" />
              <text x="43" y="14" textAnchor="middle" className="map-scale">200 km</text>
            </g>
          </svg>

          <div className="map-ribbon">
            <span className="map-ribbon-days">{t(offer.duration)}</span>
            <span className="map-ribbon-od">
              <b>{t("Départ")}</b> {t(PLACES[startKey][0])}
              <i aria-hidden="true">→</i>
              <b>{t("Arrivée")}</b> {t(PLACES[endKey][0])}
            </span>
            <span className="map-ribbon-time">{t("Trajet estimé")} {map.total}</span>
          </div>
        </div>

        <div className="route-timeline">
          <div className="route-timeline-head">
            <h4>{t("Itinéraire & durées")}</h4>
            <span>{map.total}</span>
          </div>
          <p className="route-timeline-sub">{t("Durées de trajet estimées à titre indicatif ; à reconfirmer selon l’état des routes, pistes et liaisons aériennes.")}</p>
          <ol className="route-steps">
            {legs.map((l, i) => (
              <li key={i}>
                <span className="route-step-num">{i + 1}</span>
                <div className="route-step-body">
                  <div className="route-step-od">
                    <b>{t(PLACES[l.from][0])}</b>
                    <span aria-hidden="true">→</span>
                    <b>{t(PLACES[l.to][0])}</b>
                  </div>
                  <div className="route-step-meta">
                    <span className="route-step-mode"><ArrowIcon mode={l.mode} />{t(l.mode)}</span>
                    <span className="route-step-time">{l.time} · {l.km} km</span>
                  </div>
                  <p className="route-step-note">{t(l.note)}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="route-legend">
            <span className="route-legend-title">{t("Légende")}</span>
            {usedModes.map((m) => (
              <span key={m} className="route-legend-item">
                <i style={{ background: MODE_COLOR[m] }} />
                {t(m)}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
