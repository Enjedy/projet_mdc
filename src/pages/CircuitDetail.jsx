import { Link, useParams } from "react-router-dom";
import { useLang } from "../i18n.jsx";
import { CIRCUITS, slug } from "../data.js";
import { OfferDetails } from "../components/OfferModal.jsx";
import { NotFound } from "./Other.jsx";

export default function CircuitDetail() {
  const { t } = useLang();
  const { id } = useParams();
  const circuit = CIRCUITS.find(([name]) => slug(name) === id);

  if (!circuit) return <NotFound />;

  return (
    <section className="circuit-detail-page">
      <Link className="offer-back" to="/circuits">← {t("Nos circuits")}</Link>
      <OfferDetails circuit={circuit} />
    </section>
  );
}
