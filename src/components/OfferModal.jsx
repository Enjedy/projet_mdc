import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useLang } from "../i18n.jsx";
import { OFFER_NOTICE } from "../data.js";
import RouteMap from "./RouteMap.jsx";

const svg = (children, cls = "") => (
  <svg
    className={cls}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

const ICONS = {
  check: svg(<path d="M4 12.5l5 5L20 6.5" />),
  cross: svg(<><path d="M6 6l12 12" /><path d="M18 6L6 18" /></>),
  clock: svg(<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" /></>),
  calendar: svg(<><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M8 3v4M16 3v4M3 10h18" /></>),
  pin: svg(<><path d="M12 21s-6-5.2-6-10a6 6 0 1 1 12 0c0 4.8-6 10-6 10z" /><circle cx="12" cy="11" r="2" /></>),
  info: svg(<><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></>),
  alert: svg(<><path d="M12 3l9 16H3L12 3z" /><path d="M12 9v4M12 16h.01" /></>),
  car: svg(<><path d="M3 15.5l1.4-4.3A2 2 0 0 1 6.3 9.5h11.4a2 2 0 0 1 1.9 1.7L21 15.5" /><path d="M3 15.5h18v3H3z" /><circle cx="7.5" cy="18.5" r="1.6" /><circle cx="16.5" cy="18.5" r="1.6" /></>),
  noCar: svg(<><path d="M3 15.5l1.4-4.3A2 2 0 0 1 6.3 9.5h11.4a2 2 0 0 1 1.9 1.7L21 15.5" /><path d="M3 15.5h18v3H3z" /><circle cx="7.5" cy="18.5" r="1.6" /><circle cx="16.5" cy="18.5" r="1.6" /><path d="M3 3l18 18" /></>),
  close: svg(<><path d="M6 6l12 12" /><path d="M18 6L6 18" /></>),
  arrow: svg(<><path d="M4 12h15" /><path d="M13 6l6 6-6 6" /></>, "offer-arrow"),
};

const vehicleStatusLabel = (status, t) =>
  status === "included"
    ? t("Véhicule inclus")
    : status === "conditional"
      ? t("Véhicule sous réserve")
      : t("Sans véhicule privé");

export function OfferDetails({ circuit }) {
  const { t } = useLang();
  const [name, theme, region, route, offer] = circuit;
  const v = offer.vehicle;

  const subject = `${t("Devis")} : ${t(name)} (${offer.dates})`;
  const message = [
    t("Bonjour, je souhaite recevoir un devis pour ce circuit :"),
    `${t(name)} — ${t(offer.duration)} — ${offer.dates}`,
    `${t("Véhicule")} : ${vehicleStatusLabel(v.status, t)} — ${t(v.label)}`,
  ].join("\n");
  const contactTo = `/contact?sujet=${encodeURIComponent(subject)}&message=${encodeURIComponent(message)}`;

  return (
    <div className="offer-detail">
      <div className="offer-hero">
        <div className="offer-hero-top">
          <span className="offer-cat">{t(offer.category)}</span>
          <span className="offer-status">{t("Dates proposées – sous réserve de confirmation")}</span>
        </div>
        <h2 id="offer-title">{t(name)}</h2>
        <div className="offer-tags">
          <span className="tag tag-soft">{t(theme)}</span>
          <span className="tag tag-soft">{t(region)}</span>
        </div>
        <div className="offer-meta">
          <span className="offer-meta-item">
            {ICONS.clock}
            <span><b>{t("Durée")}</b>{t(offer.duration)}</span>
          </span>
          <span className="offer-meta-item">
            {ICONS.calendar}
            <span><b>{t("Dates proposées")}</b>{offer.dates}</span>
          </span>
        </div>
      </div>

      <RouteMap circuit={circuit} />

      <div className="offer-body">
        <div className="offer-route">
          {ICONS.pin}
          <p><b>{t("Trajet indicatif")} :</b> {route}</p>
        </div>
        <div className="offer-season">
          {ICONS.info}
          <p><b>{t("Période & logique du choix")} :</b> {t(offer.season)}</p>
        </div>

        <div className={`offer-vehicle vehicle-${v.status}`}>
          <div className="offer-vehicle-icon">
            {v.status === "excluded" ? ICONS.noCar : v.status === "conditional" ? ICONS.alert : ICONS.car}
          </div>
          <div className="offer-vehicle-text">
            <div className="offer-vehicle-head">
              <h3>{t("Véhicule & transport")}</h3>
              <span className="offer-vehicle-badge">{vehicleStatusLabel(v.status, t)}</span>
            </div>
            <p className="offer-vehicle-label">{t(v.label)}</p>
            <p className="offer-vehicle-detail">{t(v.detail)}</p>
          </div>
        </div>

        <div className="offer-cols">
          <div className="offer-col offer-col-in">
            <h3>{ICONS.check}{t("Inclus dans l’offre")}</h3>
            <ul>
              {offer.included.map((item) => (
                <li key={item}>{ICONS.check}<span>{t(item)}</span></li>
              ))}
            </ul>
          </div>
          <div className="offer-col offer-col-out">
            <h3>{ICONS.cross}{t("Non inclus")}</h3>
            <ul>
              {offer.excluded.map((item) => (
                <li key={item}>{ICONS.cross}<span>{t(item)}</span></li>
              ))}
            </ul>
          </div>
        </div>

        {!!offer.conditions.length && (
          <div className="offer-conditions">
            <h3>{ICONS.alert}{t("Conditions particulières")}</h3>
            <ul>
              {offer.conditions.map((item) => (
                <li key={item}>{t(item)}</li>
              ))}
            </ul>
          </div>
        )}

        <p className="offer-notice">{t(OFFER_NOTICE)}</p>
      </div>

      <div className="offer-actions">
        <Link className="btn offer-quote" to={contactTo}>
          <span>{t("Demander ce devis")}</span>
          {ICONS.arrow}
        </Link>
      </div>
    </div>
  );
}

export default function OfferModal({ circuit, onClose }) {
  const { t } = useLang();
  const closeRef = useRef(null);

  useEffect(() => {
    if (!circuit) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [circuit, onClose]);

  if (!circuit) return null;

  return (
    <div
      className="offer-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="offer-modal" role="dialog" aria-modal="true" aria-labelledby="offer-title">
        <button
          ref={closeRef}
          type="button"
          className="offer-close"
          onClick={onClose}
          aria-label={t("Fermer")}
        >
          {ICONS.close}
        </button>
        <OfferDetails circuit={circuit} />
      </div>
    </div>
  );
}
