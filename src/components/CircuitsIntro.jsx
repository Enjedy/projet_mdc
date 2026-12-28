import { useEffect, useRef, useState } from "react";
import { useLang } from "../i18n.jsx";
import { bg } from "../data.js";

const Place = ({ children }) => <strong className="intro-place">{children}</strong>;

// Photos déjà présentes dans src/data.js (aucune photo dédiée à Makay, Tsingy,
// Andringitra, aux rivières ou aux moyens de transport n'existe dans le projet).
const SCENES = [
  { image: "03/circuit4.jpg", fr: "Makay · Tsingy · Andringitra", en: "Makay · Tsingy · Andringitra" },
  { image: "03/circuit2.jpg", fr: "Tsiribihina · Manambolo", en: "Tsiribihina · Manambolo" },
  { image: "03/Photo_101-500x704.jpg", fr: "Itinéraires & équipe", en: "Itineraries & team" },
];

const ICONS = {
  suv: (
    <>
      <path d="M3 15.5l1.4-4.3A2 2 0 0 1 6.3 9.5h11.4a2 2 0 0 1 1.9 1.7L21 15.5" />
      <path d="M3 15.5h18v3H3z" />
      <path d="M6.5 12.5h11" />
      <circle cx="7.5" cy="18.5" r="1.6" />
      <circle cx="16.5" cy="18.5" r="1.6" />
    </>
  ),
  pirogue: (
    <>
      <path d="M2 16.5c3.5 2.8 16.5 2.8 20 0l-2.5-2.5H4.5L2 16.5z" />
      <path d="M9 10.5l7 5.5" />
      <path d="M7.5 8.5l2.5 1-1 2.5" />
    </>
  ),
  motorboat: (
    <>
      <path d="M2.5 16l2 3h13.5l3-3H2.5z" />
      <path d="M15 16V9h3l1.5 7" />
      <path d="M15 12h3" />
      <path d="M2 21c1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1" />
    </>
  ),
  ferry: (
    <>
      <path d="M3 15.5h18l-2 3.5H5l-2-3.5z" />
      <path d="M6 15.5V9.5h12v6" />
      <path d="M9 9.5V6.5h6v3" />
      <circle cx="9.5" cy="12.5" r=".8" />
      <circle cx="14.5" cy="12.5" r=".8" />
      <path d="M2 21c1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1" />
    </>
  ),
  zebu: (
    <>
      <circle cx="6" cy="17.5" r="2.5" />
      <circle cx="16" cy="17.5" r="2.5" />
      <path d="M6 17.5h10M8 17.5v-5.5h7v5.5" />
      <path d="M15 12l3-3" />
      <path d="M18 9c1.5-1.3 3-1.2 4 .3M18 9c0-1.5.7-2.6 2-3.2" />
    </>
  ),
};

const PIN = (
  <svg
    className="intro-pill-pin"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M12 21s-6-5.2-6-10a6 6 0 1 1 12 0c0 4.8-6 10-6 10z" />
    <circle cx="12" cy="11" r="2" />
  </svg>
);

const TRANSPORTS = [
  { icon: "suv", fr: "Véhicule tout-terrain", en: "4×4 vehicle", side: "left", top: "14%", tilt: "-4deg", dur: "4.2s", delay: "-0.4s" },
  { icon: "pirogue", fr: "Pirogue traditionnelle", en: "Traditional pirogue", side: "left", top: "46%", tilt: "3deg", dur: "3.6s", delay: "-1.7s" },
  { icon: "motorboat", fr: "Bateau à moteur", en: "Motorboat", side: "left", top: "78%", tilt: "-3deg", dur: "4.8s", delay: "-2.6s" },
  { icon: "ferry", fr: "Ferry", en: "Ferry", side: "right", top: "36%", tilt: "4deg", dur: "3.9s", delay: "-1.1s" },
  { icon: "zebu", fr: "Charrette à zébu", en: "Zebu cart", side: "right", top: "72%", tilt: "-5deg", dur: "4.5s", delay: "-3.1s" },
];

const CONTENT = {
  fr: {
    title: "Circuits Aventures",
    tagline: "Vivez une aventure à votre image",
    scenes: [
      <>
        Madagascar est sans nul doute la terre d'aventures par excellence.{" "}
        S'immerger dans des sites inexplorés comme le <Place>Makay</Place>,{" "}
        se perdre dans les dédales pointus des <Place>Tsingy</Place> ou explorer{" "}
        les paysages extraterrestres de l'<Place>Andringitra</Place> comblera{" "}
        les désirs des aventuriers les plus férus.
      </>,
      <>
        Les descentes de rivières et les campings le long de la{" "}
        <Place>Tsiribihina</Place> ou du <Place>Manambolo</Place> agrémentent{" "}
        les parcours et permettent de côtoyer des peuples accueillants et souriants.{" "}
        Ces circuits se déclinent au gré des goûts des voyageurs.
      </>,
      <>Les moyens de transport varient selon les itinéraires :</>,
    ],
    etc: ", etc.",
    note: (
      <>
        L'assistance de l'équipe d'experts de Madagascar Touring vous garantit{" "}
        une aventure en bonne et due forme !
      </>
    ),
    cta: "Voir les circuits",
  },
  en: {
    title: "Adventure Tours",
    tagline: "Live an adventure made for you",
    scenes: [
      <>
        Madagascar is unquestionably the land of adventure. Immersing yourself in{" "}
        unexplored sites like the <Place>Makay</Place>, getting lost in the sharp{" "}
        labyrinths of the <Place>Tsingy</Place> or exploring the otherworldly{" "}
        landscapes of the <Place>Andringitra</Place> will fulfil the wishes of the{" "}
        most passionate adventurers.
      </>,
      <>
        River descents and camps along the <Place>Tsiribihina</Place> or the{" "}
        <Place>Manambolo</Place> add to the journeys and let you meet welcoming,{" "}
        smiling communities. These tours can be tailored to every traveller's taste.
      </>,
      <>Transport varies depending on the itinerary:</>,
    ],
    etc: ", etc.",
    note: (
      <>
        The support of Madagascar Touring's team of experts guarantees you an{" "}
        adventure in the finest tradition!
      </>
    ),
    cta: "See the tours",
  },
};

export default function CircuitsIntro() {
  const { lang } = useLang();
  const c = CONTENT[lang] || CONTENT.fr;
  const [active, setActive] = useState(0);
  const [stickyTop, setStickyTop] = useState(84);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" && window.matchMedia("(max-width: 700px)").matches
  );
  const sceneRefs = useRef([]);

  // Mesure réelle du menu sticky (il peut se replier sur petit écran).
  useEffect(() => {
    const measure = () => {
      const h = document.querySelector(".mt header")?.offsetHeight || 64;
      setStickyTop(h + 16);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 700px)");
    const onChange = (e) => setIsMobile(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const nodes = sceneRefs.current.filter(Boolean);
    if (!nodes.length) return;
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setActive(0);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (!visible.length) return;
        visible.sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const next = nodes.indexOf(visible[0].target);
        if (next !== -1) setActive(next);
      },
      {
        rootMargin: isMobile ? "-48% 0px -12% 0px" : "-35% 0px -35% 0px",
        threshold: [0, 0.2, 0.4, 0.6],
      }
    );

    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, [isMobile]);

  const scrollToCircuits = () => {
    const target =
      document.querySelector(".circuits-page > h2") ||
      document.querySelector(".circuit-list");
    if (!target) return;
    const header = document.querySelector(".mt header");
    const offset = (header?.offsetHeight || 64) + 16;
    window.scrollTo({
      top: target.getBoundingClientRect().top + window.scrollY - offset,
      behavior: "smooth",
    });
  };

  return (
    <section
      className="circuits-intro"
      aria-labelledby="circuits-intro-title"
      style={{ "--intro-sticky-top": `${stickyTop}px` }}
    >
      <div className="intro-layout">
        <div className="intro-media">
          <div className="intro-media-inner">
            {SCENES.map((scene, i) => (
              <div
                key={scene.image}
                className={i === active ? "intro-media-slide on" : "intro-media-slide"}
                style={bg(scene.image)}
                aria-hidden="true"
              />
            ))}

            <div className="intro-media-head">
              <h1 id="circuits-intro-title" className="intro-title">
                {c.title}
              </h1>
              <p className="intro-tagline">{c.tagline}</p>
            </div>

            <div className="intro-media-caption" aria-live="polite">
              <span>{SCENES[active][lang] || SCENES[active].fr}</span>
              <span className="intro-media-count">0{active + 1} / 03</span>
            </div>
          </div>
        </div>

        <div className="intro-scenes">
          {c.scenes.map((content, i) => (
            <div
              key={i}
              ref={(el) => (sceneRefs.current[i] = el)}
              className={i === active ? "intro-scene active" : "intro-scene"}
            >
              <span className="intro-scene-num">0{i + 1}</span>
              <p>{content}</p>
            </div>
          ))}

          <div className="intro-pills">
            {TRANSPORTS.map((item) => (
              <span
                key={item.icon}
                className={`intro-pill-slot ${item.side}`}
                style={{ top: item.top, "--tilt": item.tilt }}
              >
                <span
                  className="intro-pill"
                  style={{ "--float-dur": item.dur, "--float-delay": item.delay }}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    {ICONS[item.icon]}
                  </svg>
                  {item[lang] || item.fr}
                  {PIN}
                </span>
              </span>
            ))}
            <span className="intro-etc">{c.etc}</span>
          </div>

          <p className="intro-note">{c.note}</p>

          <div className="intro-cta-wrap">
            <button type="button" className="btn intro-cta" onClick={scrollToCircuits}>
              <svg
                className="intro-cta-compass"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M15.8 8.2l-2.3 5.3-5.3 2.3 2.3-5.3 5.3-2.3z" />
                <circle cx="12" cy="12" r=".9" fill="currentColor" stroke="none" />
              </svg>
              <span>{c.cta}</span>
              <svg
                className="intro-cta-arrow"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 12h15" />
                <path d="M13 6l6 6-6 6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
