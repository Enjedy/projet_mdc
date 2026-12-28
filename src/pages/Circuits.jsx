import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useLang } from "../i18n.jsx";
import Filters from "../components/Filters.jsx";
import CircuitsIntro from "../components/CircuitsIntro.jsx";
import OfferModal from "../components/OfferModal.jsx";
import { CIRCUITS, CIRCUIT_DESC, THEMES, bg } from "../data.js";

const themeImage = (theme) => THEMES.find(([name]) => name === theme)?.[2] || "03/circuit1.jpg";

export default function Circuits() {
  const { t } = useLang();
  const [params, setParams] = useSearchParams();
  const [selected, setSelected] = useState(null);
  const theme = params.get("theme") || "";
  const region = params.get("region") || "";
  const found = CIRCUITS.filter(([, th, r]) => (!theme || th === theme) && (!region || r === region));

  return (
    <section className="circuits-page">
      <CircuitsIntro />
      <h2>{t("Nos circuits")}</h2>
      <div className="search">
        <Filters
          theme={theme}
          region={region}
          onChange={(nextTheme, nextRegion) => {
            const next = new URLSearchParams();
            if (nextTheme) next.set("theme", nextTheme);
            if (nextRegion) next.set("region", nextRegion);
            setParams(next);
          }}
        />
      </div>

      <div className="circuit-list">
        {found.map(([name, th, r, route, offer]) => (
          <article className="circuit-card" key={name} tabIndex={0}>
            <div className="circuit-inner">
              <div className="circuit-face circuit-front" style={bg(themeImage(th))}>
                <div className="circuit-front-top">
                  <span className="tag">{t(th)}</span>
                  <span className="tag tag-soft">{t(r)}</span>
                </div>
                <div className="circuit-front-body">
                  <p className="circuit-kicker">Madagascar Touring</p>
                  <h3>{t(name)}</h3>
                </div>
              </div>

              <div className="circuit-face circuit-back">
                <div className="circuit-back-media" style={bg(themeImage(th))} aria-hidden="true" />
                <div className="circuit-back-content">
                  <p className="circuit-kicker">{t(th)} · {t(r)}</p>
                  <h3>{t(name)}</h3>
                  <div className="circuit-meta">
                    <span>{t(offer.duration)}</span>
                    <span>{offer.dates}</span>
                    <span className={`circuit-vehicle circuit-vehicle-${offer.vehicle.status}`}>
                      {offer.vehicle.status === "included"
                        ? t("Véhicule inclus")
                        : offer.vehicle.status === "conditional"
                          ? t("Véhicule sous réserve")
                          : t("Sans véhicule privé")}
                    </span>
                  </div>
                  <p className="circuit-route-full"><strong>{t("Trajet")} :</strong> {route}</p>
                  <p className="circuit-desc">{t(CIRCUIT_DESC)}</p>
                  <div className="circuit-actions">
                    <button
                      type="button"
                      className="btn circuit-cta"
                      onClick={() => setSelected(found.find(([n]) => n === name))}
                    >
                      {t("Demander un devis")}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {!found.length && (
        <p className="empty-state">
          {t("Aucun circuit pour ce choix.")}{" "}
          <Link to={`/contact?sujet=${encodeURIComponent(t("Circuit sur mesure"))}`}>
            {t("Demandez un circuit sur mesure")}
          </Link>
          .
        </p>
      )}

      <OfferModal circuit={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
