import { createContext, useContext, useEffect, useState } from "react";

const EN = {
  "Accueil": "Home",
  "Circuits": "Tours",
  "Location": "Rental",
  "Actualités": "News",
  "À propos": "About",
  "Contact": "Contact",
  "Urgences": "Emergencies",
  "Mentions légales": "Legal notice",
  "Écrire sur WhatsApp": "Message us on WhatsApp",
  "Thème": "Theme",
  "Tous les thèmes": "All themes",
  "Destination": "Destination",
  "Toute l’île": "The whole island",
  "Nord": "North",
  "Sud": "South",
  "Est": "East",
  "Ouest": "West",
  "Centre": "Central",
  "région": "region",
  "places": "seats",
  "Voiture légère": "Sedan",
  "Toutes options": "Fully equipped",
  "4 roues motrices, climatisation": "Four-wheel drive, air conditioning",
  "Climatisation": "Air conditioning",
  "4 roues motrices, prise 220 V": "Four-wheel drive, 220 V socket",
  "Bus 4×4": "4×4 bus",
  "Demander ce véhicule": "Request this vehicle",
  "Nos circuits": "Our tours",
  "Voir le circuit": "View tour",
  "Aucun circuit pour ce choix.": "No tour matches this choice.",
  "Demandez un circuit sur mesure": "Ask for a tailor-made tour",
  "Circuit sur mesure": "Tailor-made tour",
  "Durée, itinéraire jour par jour, prestations et photos : à compléter par l’agence.": "Duration, daily itinerary, services and photos: to be completed by the agency.",
  "Demander un devis": "Request a quote",
  "Devis": "Quote",
  "Trajet": "Route",
  "Des trajets bien organisés, des vues panoramiques et des étapes pensées pour vous faire vivre Madagascar en toute sérénité.": "Well-organized routes, panoramic views and thoughtfully planned stops to help you experience Madagascar with peace of mind.",
  "Parlez-nous de votre voyage": "Tell us about your trip",
  "Réponse en français ou en anglais.": "We reply in French or English.",
  "Nom": "Name",
  "E-mail": "Email",
  "Sujet": "Subject",
  "Message": "Message",
  "Dates, nombre de personnes, envies": "Dates, group size, wishes",
  "Préparer l’e-mail": "Prepare email",
  "Téléphone": "Phone",
  "Adresse": "Address",
  "Madagascar, à votre rythme": "Madagascar, at your own pace",
  "Circuits, navette et location de véhicules avec une équipe malgache.": "Tours, shuttle and vehicle rental with a Malagasy team.",
  "Trouver mon circuit": "Find my tour",
  "Découvrir nos circuits": "Explore our tours",
  "Choisissez votre façon de voyager": "Choose your way to travel",
  "Balnéaire et baleines": "Beaches and whales",
  "Plages, farniente et observation des baleines.": "Beaches, relaxation and whale watching.",
  "Aventure": "Adventure",
  "Descentes de rivières et pistes de l’Ouest.": "River descents and western dirt tracks.",
  "Trekking": "Trekking",
  "Marcher au rythme des villages et des massifs.": "Walk among villages and mountains.",
  "Nature et découverte": "Nature and discovery",
  "Lémuriens, forêts et paysages endémiques.": "Lemurs, forests and endemic landscapes.",
  "Circuits spécialisés": "Special-interest tours",
  "Photographie et autres voyages à thème.": "Photography and other themed trips.",
  "Transit à Antananarivo": "Antananarivo stopover",
  "Transferts et visites de la capitale.": "Transfers and visits of the capital.",
  "La RN7 authentique": "The authentic RN7",
  "Trekking le long de la RN7": "Trekking along the RN7",
  "Descente de la Tsiribihina": "Tsiribihina river descent",
  "Descente de la Manambolo": "Manambolo river descent",
  "Andasibe, au plus près de la nature": "Andasibe, close to nature",
  "L’Est verdoyant": "The lush East",
  "Ampefy, terre de volcans": "Ampefy, land of volcanoes",
  "Antananarivo, la ville des Mille": "Antananarivo, city of the thousand",
  "Est et Nord de Madagascar": "East and North Madagascar",
  "Voyage photo à Madagascar": "Photo trip in Madagascar",
  "Navette des Tsingy": "Tsingy shuttle",
  "Liaison Morondava, Bekopaka, Morondava.": "Morondava to Bekopaka and back.",
  "Réserver la navette": "Book the shuttle",
  "Navette Tsingy": "Tsingy shuttle",
  "Nos véhicules": "Our vehicles",
  "Location de voitures et de bus": "Car and bus rental",
  "Une équipe d’ici": "A local team",
  "Madagascar Touring vous aide à préparer votre voyage à Madagascar.": "Madagascar Touring helps you plan your trip to Madagascar.",
  "100 % malgache": "100% Malagasy",
  "Guides, personnel et propriétaires sont tous d’origine malgache.": "Guides, staff and owners are all Malagasy.",
  "Deux langues": "Two languages",
  "Notre équipe parle français et anglais.": "Our team speaks French and English.",
  "Expérience": "Experience",
  "Des années à accompagner les voyageurs sur l’île.": "Years of guiding travellers around the island.",
  "Exemple : saison des baleines": "Example: whale season",
  "Exemple : navette des Tsingy": "Example: Tsingy shuttle",
  "Texte à rédiger par l’agence.": "Text to be written by the agency.",
  "À compléter : raison sociale, numéros d’immatriculation, hébergeur, conditions de vente.": "To be completed: company name, registration numbers, host, terms of sale.",
  "Page introuvable": "Page not found",
  "Retour à l’accueil": "Back to home",

  // Calendrier 2027 & fiches offres
  "Andasibe & Mantadia": "Andasibe & Mantadia",
  "Morondava & Allée des Baobabs": "Morondava & Avenue of the Baobabs",
  "Nosy Be & archipel": "Nosy Be & archipelago",
  "Île Sainte-Marie": "Sainte-Marie Island",
  "Route Nationale 7 & Isalo": "National Road 7 & Isalo",
  "Ampefy & Itasy": "Ampefy & Itasy",
  "Antsirabe & Betafo": "Antsirabe & Betafo",
  "Tamatave & canal des Pangalanes": "Toamasina & Pangalanes Canal",
  "Diego-Suarez & Montagne d’Ambre": "Diego-Suarez & Amber Mountain",
  "Toliara & Anakao": "Toliara & Anakao",
  "Fort-Dauphin & environs": "Fort-Dauphin & surroundings",
  "Tsingy de Bemaraha": "Tsingy de Bemaraha",
  "Circuit national": "National tour",
  "Autre offre nationale": "Other domestic offer",
  "Extension": "Extension",
  "Extension sous étude": "Extension subject to feasibility",
  "2 j / 1 n": "2 days / 1 night",
  "3 j / 2 n": "3 days / 2 nights",
  "4 j / 3 n": "4 days / 3 nights",
  "5 j / 4 n": "5 days / 4 nights",
  "6 j / 5 n": "6 days / 5 nights",
  "7 j / 6 n": "7 days / 6 nights",
  "9 jours": "9 days",
  "Durée": "Duration",
  "Dates proposées": "Proposed dates",
  "Dates proposées – sous réserve de confirmation": "Proposed dates – subject to confirmation",
  "Trajet indicatif": "Indicative route",
  "Période & logique du choix": "Season & reason for the choice",
  "Véhicule": "Vehicle",
  "Véhicule & transport": "Vehicle & transport",
  "Véhicule inclus": "Vehicle included",
  "Véhicule sous réserve": "Vehicle subject to feasibility",
  "Sans véhicule privé": "No private vehicle",
  "Inclus dans l’offre": "Included in the offer",
  "Non inclus": "Not included",
  "Conditions particulières": "Special conditions",
  "Demander ce devis": "Request this quote",
  "Fermer": "Close",
  "Bonjour, je souhaite recevoir un devis pour ce circuit :": "Hello, I would like to request a quote for this tour:",
  "Offre indicative : dates, tarifs et prestations à confirmer par accord écrit des hôtels, transporteurs, guides, parcs et compagnies aériennes. Le jour de départ et le jour de retour sont comptés inclusivement.": "Indicative offer: dates, prices and services to be confirmed by written agreement from hotels, transport providers, guides, parks and airlines. Departure day and return day are both counted.",

  "Début de saison sèche ; sentiers généralement plus confortables.": "Start of the dry season; trails are generally more comfortable.",
  "Saison sèche, favorable aux déplacements dans l’Ouest et aux pistes.": "Dry season, ideal for travel in the West and on dirt tracks.",
  "Période de saison sèche ; excursions maritimes selon météo et opérateur.": "Dry season; sea excursions subject to weather and operator.",
  "Période d’observation des baleines généralement située entre juillet et septembre ; observation jamais garantie.": "Whale watching season generally runs from July to September; sightings are never guaranteed.",
  "Saison sèche, favorable aux étapes routières et aux randonnées.": "Dry season, ideal for road stages and hiking.",
  "Circuit possible toute l’année ; date choisie en fin de saison sèche, accès à vérifier.": "Tour available year-round; date set at the end of the dry season, access to be verified.",
  "Vérifier météo, routes et hébergements.": "Check weather, roads and accommodation.",
  "Côte Est plus humide : confirmer météo, navigation et prestataires.": "Wetter East coast: confirm weather, navigation and suppliers.",
  "Saison sèche ; vérifier les accès aux sites et les transferts.": "Dry season; check site access and transfers.",
  "Période sèche du Sud-Ouest ; sorties en mer selon conditions.": "Dry period in the South-West; sea trips subject to conditions.",
  "Fin de saison sèche ; confirmer liaisons, routes et hébergements.": "End of the dry season; confirm connections, roads and accommodation.",
  "Période sèche généralement plus favorable ; vente uniquement après étude logistique et confirmation des pistes.": "Generally more favourable dry period; sale only after a logistic study and confirmation of track conditions.",

  "4×4 Toyota LC HDJ100 ou Hyundai Terracan": "4×4 Toyota LC HDJ100 or Hyundai Terracan",
  "Chauffeur-guide et carburant inclus. Berline Peugeot 406 possible pour 2 à 3 personnes sur la RN2 goudronnée.": "Driver-guide and fuel included. Peugeot 406 sedan possible for 2–3 people on the paved RN2.",
  "4×4 Toyota LC HDJ100 ou Gazkar Gazelle": "4×4 Toyota LC HDJ100 or Gazkar Gazelle",
  "Chauffeur-guide expérimenté des pistes de l’Ouest et carburant inclus. Bus Forland aménagé 4×4 pour les groupes nombreux.": "Driver-guide experienced on Western tracks and fuel included. 4×4 Forland bus for larger groups.",
  "Transferts locaux et excursions maritimes assurés par des opérateurs agréés. Aucune location de voiture autonome proposée sur l’archipel ; vols domestiques à ajouter au devis.": "Local transfers and sea excursions by licensed operators. No self-drive car rental on the archipelago; domestic flights to be added to the quote.",
  "Transferts sur l’île et excursion baleines avec opérateur agréé. Aucune location de voiture proposée ; vols domestiques non inclus.": "Transfers on the island and whale watching with a licensed operator. No car rental; domestic flights not included.",
  "4×4 Toyota LC HDJ100 ou Bus Forland aménagé 4×4": "4×4 Toyota LC HDJ100 or 4×4 Forland bus",
  "Véhicule dimensionné selon le nombre de participants, avec chauffeur-guide, carburant et frais de route inclus.": "Vehicle sized to group size, with driver-guide, fuel and road fees included.",
  "4×4 Hyundai Terracan ou Peugeot 406": "4×4 Hyundai Terracan or Peugeot 406",
  "Chauffeur-guide et carburant inclus ; véhicule adapté au nombre de participants et à l’état des accès.": "Driver-guide and fuel included; vehicle adapted to group size and access conditions.",
  "Peugeot 406 ou 4×4 Hyundai Terracan": "Peugeot 406 or 4×4 Hyundai Terracan",
  "Chauffeur-guide et carburant inclus, selon le nombre de participants et les conditions de route.": "Driver-guide and fuel included, depending on group size and road conditions.",
  "Transfert route et navigation sur le canal assurés par des prestataires agréés. Aucune location de voiture autonome ; vols domestiques non inclus.": "Road transfer and canal navigation by licensed suppliers. No self-drive car rental; domestic flights not included.",
  "4×4 Toyota LC HDJ100 sur place": "4×4 Toyota LC HDJ100 on site",
  "Véhicule 4×4 avec chauffeur-guide pour l’accès au parc et aux sites du Nord, carburant inclus. Vol Antananarivo ↔ Diego-Suarez exclu.": "4×4 with driver-guide for park access and Northern sites, fuel included. Antananarivo ↔ Diego-Suarez flight excluded.",
  "Transfert local et traversée vers Anakao opérés par prestataires agréés. Aucune location de voiture proposée ; vols domestiques non inclus.": "Local transfer and crossing to Anakao by licensed suppliers. No car rental; domestic flights not included.",
  "Chauffeur-guide, carburant et frais de route inclus ; liaisons et pistes du Sud à confirmer avant départ.": "Driver-guide, fuel and road fees included; Southern connections and tracks to be confirmed before departure.",
  "4×4 proposé sous réserve d’étude logistique": "4×4 proposed subject to logistic study",
  "4×4 (Gazkar Gazelle / Toyota LC HDJ100 ou Bus Forland 4×4) avec chauffeur-guide des pistes de l’Ouest, carburant et traversées (pirogue / ferry) : intégré au devis uniquement après validation de la fiche de faisabilité.": "4×4 (Gazkar Gazelle / Toyota LC HDJ100 or 4×4 Forland bus) with driver-guide experienced on Western tracks, fuel and river crossings (pirogue / ferry): included in the quote only after the feasibility sheet is validated.",

  "Véhicule privé avec chauffeur-guide (selon nombre de participants)": "Private vehicle with driver-guide (depending on group size)",
  "Carburant, péages et frais de route": "Fuel, tolls and road fees",
  "Hébergements selon la durée, petit-déjeuner inclus": "Accommodation per itinerary, breakfast included",
  "Guides locaux et droits d’entrée aux sites prévus": "Local guides and entrance fees to scheduled sites",
  "Assistance Madagascar Touring pendant le séjour": "Madagascar Touring assistance throughout the stay",
  "Droits d’entrée et guide du parc d’Andasibe-Mantadia": "Entrance fees and guide for Andasibe-Mantadia National Park",
  "Déplacements sur pistes de l’Ouest et visite de l’Allée des Baobabs": "Travel on Western tracks and visit to the Avenue of the Baobabs",
  "Randonnées dans le parc de l’Isalo et étapes de la RN7": "Hiking in Isalo National Park and RN7 stops",
  "Visite des geysers d’Analavory, des chutes de la Lily et du lac Itasy": "Visit to Analavory geysers, Lily waterfalls and Lake Itasy",
  "Découverte d’Antsirabe, des lacs et des environs de Betafo": "Discovery of Antsirabe, the lakes and Betafo surroundings",
  "Droits d’entrée et guide du parc national de la Montagne d’Ambre": "Entrance fees and guide for Amber Mountain National Park",
  "Découverte de Fort-Dauphin, Siby, Nahampoana et environs": "Discovery of Fort-Dauphin, Siby, Nahampoana and surroundings",
  "Traversées de la Manambolo (pirogue / ferry selon état de la rivière)": "Manambolo crossings (pirogue / ferry depending on river conditions)",
  "Guides de parc et droits d’entrée du Tsingy de Bemaraha": "Park guides and entrance fees for Tsingy de Bemaraha",
  "Étude logistique, moyens de communication et plan de secours": "Logistic study, communication means and backup plan",
  "Transferts locaux aéroport / hôtel par prestataires agréés": "Local airport / hotel transfers by licensed suppliers",
  "Excursions prévues au programme avec opérateurs agréés": "Scheduled excursions with licensed operators",
  "Coordination et assistance Madagascar Touring": "Coordination and assistance by Madagascar Touring",
  "Excursions maritimes prévues selon météo et opérateurs agréés": "Scheduled sea excursions subject to weather and licensed operators",
  "Excursion d’observation des baleines avec opérateur agréé (sous réserve)": "Whale-watching excursion with a licensed operator (subject to availability)",
  "Navigation sur le canal des Pangalanes avec prestataire agréé": "Pangalanes Canal navigation with a licensed supplier",
  "Traversée et sorties en mer selon conditions météo": "Crossing and sea trips subject to weather conditions",

  "Vols internationaux et domestiques": "International and domestic flights",
  "Visa et assurance voyage": "Visa and travel insurance",
  "Repas non mentionnés au programme et boissons": "Meals not listed in the itinerary and drinks",
  "Dépenses personnelles et pourboires": "Personal expenses and gratuities",
  "Activités optionnelles hors programme": "Optional activities outside the itinerary",
  "Véhicule privé / location de voiture (non proposé sur ce circuit)": "Private vehicle / car rental (not offered on this tour)",
  "Excursions maritimes selon météo et opérateurs agréés": "Sea excursions subject to weather and licensed operators",

  "État des pistes de l’Ouest à reconfirmer avant départ.": "Condition of Western tracks to be reconfirmed before departure.",
  "Excursions maritimes dépendant de la météo et des opérateurs agréés.": "Sea excursions depend on weather and licensed operators.",
  "Vols domestiques Antananarivo ↔ Nosy Be non inclus.": "Domestic flights Antananarivo ↔ Nosy Be not included.",
  "Observation des baleines jamais garantie.": "Whale sightings are never guaranteed.",
  "Liaisons et opérateurs à vérifier avant publication et vente.": "Connections and operators to be checked before publication and sale.",
  "Vols domestiques Antananarivo ↔ Île Sainte-Marie non inclus.": "Domestic flights Antananarivo ↔ Sainte-Marie Island not included.",
  "Randonnées adaptées à la météo et au niveau des participants.": "Hikes adapted to weather and participants' fitness level.",
  "Accès aux sites à vérifier avant départ.": "Site access to be verified before departure.",
  "Vérifier météo, routes et hébergements avant confirmation.": "Check weather, roads and accommodation before confirmation.",
  "Vols domestiques Antananarivo ↔ Tamatave non inclus.": "Domestic flights Antananarivo ↔ Toamasina not included.",
  "Vérifier les accès aux sites et les transferts.": "Check site access and transfers.",
  "Vols domestiques Antananarivo ↔ Diego-Suarez non inclus.": "Domestic flights Antananarivo ↔ Diego-Suarez not included.",
  "Sorties en mer selon conditions météo et opérateurs agréés.": "Sea trips subject to weather conditions and licensed operators.",
  "Vols domestiques Antananarivo ↔ Toliara non inclus.": "Domestic flights Antananarivo ↔ Toliara not included.",
  "Fin de saison sèche : confirmer liaisons, routes et hébergements.": "End of dry season: confirm connections, roads and accommodation.",
  "Vente uniquement après étude logistique et confirmation des pistes.": "Sale only after logistic study and confirmation of track conditions.",
  "Fiche de faisabilité obligatoire : accès, carburant, état des pistes, sécurité, communications, hébergements et plan de secours.": "Mandatory feasibility sheet: access, fuel, track condition, safety, communications, accommodation and backup plan.",
  "Départ adapté ou reporté en cas d’alerte météo, de route impraticable ou de problème de sécurité.": "Departure adapted or postponed in case of weather alert, impassable road or safety issue.",

  // Carte Madagascar & itinéraire tracé
  "Carte du trajet": "Route map",
  "Départ": "Departure",
  "Arrivée": "Arrival",
  "Trajet estimé": "Estimated travel time",
  "Itinéraire & durées": "Itinerary & travel times",
  "Durées de trajet estimées à titre indicatif ; à reconfirmer selon l’état des routes, pistes et liaisons aériennes.": "Travel times are indicative estimates; to be reconfirmed according to road and track conditions and flight connections.",
  "Légende": "Legend",
  "Canal de Mozambique": "Mozambique Channel",
  "Océan Indien": "Indian Ocean",
  "route": "Road",
  "piste": "Dirt track",
  "vol": "Flight",
  "bateau": "Boat",
  "pirogue": "Pirogue",

  "Antananarivo": "Antananarivo",
  "Antsirabe": "Antsirabe",
  "Betafo": "Betafo",
  "Ampefy": "Ampefy",
  "Geysers d’Analavory": "Analavory Geysers",
  "Andasibe": "Andasibe",
  "Mantadia": "Mantadia",
  "Tamatave": "Toamasina",
  "Canal des Pangalanes": "Pangalanes Canal",
  "Zone baleines": "Whale-watching area",
  "Nosy Be": "Nosy Be",
  "Nosy Komba": "Nosy Komba",
  "Nosy Tanikely": "Nosy Tanikely",
  "Diego-Suarez": "Diego-Suarez",
  "Montagne d’Ambre": "Amber Mountain",
  "Mahajanga": "Mahajanga",
  "Morondava": "Morondava",
  "Allée des Baobabs": "Avenue of the Baobabs",
  "Bekopaka": "Bekopaka",
  "Fianarantsoa": "Fianarantsoa",
  "Isalo / Ranohira": "Isalo / Ranohira",
  "Tuléar": "Tuléar",
  "Toliara": "Toliara",
  "Anakao": "Anakao",
  "Fort-Dauphin": "Fort-Dauphin",
  "Nahampoana": "Nahampoana",

  "RN2 goudronnée": "Paved RN2",
  "RN7 goudronnée": "Paved RN7",
  "RN7 – cols et vignobles": "RN7 – highlands and vineyards",
  "RN7 – Ranohira": "RN7 – Ranohira",
  "RN1 puis accès Itasy": "RN1 then Itasy access",
  "RN7": "RN7",
  "Accès au parc": "Park access",
  "Accès au parc national": "National park access",
  "Retour par la RN2": "Return via RN2",
  "Retour RN2": "Return via RN2",
  "Retour par la RN7": "Return via RN7",
  "Retour par la RN34 puis la RN7": "Return via RN34 then RN7",
  "Via Miandrivazo": "Via Miandrivazo",
  "Descente vers Tuléar": "Southbound to Tuléar",
  "Retour Antananarivo": "Return to Antananarivo",
  "Retour Diego-Suarez": "Return to Diego-Suarez",
  "Retour Toliara": "Return to Toliara",
  "Retour à l’hôtel": "Return to the hotel",
  "Retour sous réserve d’étude logistique": "Return subject to logistic study",
  "Lacs et environs de Betafo": "Lakes and Betafo surroundings",
  "Siby / Nahampoana": "Siby / Nahampoana",
  "Parc de Bemaraha": "Bemaraha National Park",
  "Piste + traversée de la Manambolo": "Track + Manambolo river crossing",
  "Vol domestique non inclus": "Domestic flight not included",
  "Vol domestique non inclus + transfert": "Domestic flight not included + transfer",
  "RN7 puis RN13 (ou vol non inclus)": "RN7 then RN13 (or flight not included)",
  "Excursion opérateur agréé": "Excursion with licensed operator",
  "Selon météo et opérateur": "Subject to weather and operator",
  "Observation des baleines (sous réserve)": "Whale watching (subject to availability)",
  "Navigation prestataire agréé": "Navigation with licensed supplier",
  "Traversée opérateur agréé": "Crossing with licensed operator"
};

const Ctx = createContext(null);

export function useLang() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useLang must be used within LangProvider");
  return ctx;
}

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem("lang") || "fr";
    } catch {
      return "fr";
    }
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem("lang", lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  const t = (s) => (lang === "en" ? EN[s] ?? s : s);

  return <Ctx.Provider value={{ lang, setLang, t }}>{children}</Ctx.Provider>;
}

const FLAGS = {
  fr: (
    <>
      <path fill="#fff" d="M0 0h60v40H0z" />
      <path fill="#0055a4" d="M0 0h20v40H0z" />
      <path fill="#ef4135" d="M40 0h20v40H40z" />
    </>
  ),
  en: (
    <>
      <path fill="#012169" d="M0 0h60v40H0z" />
      <path stroke="#fff" strokeWidth="8" d="M0 0l60 40M60 0L0 40" />
      <path stroke="#c8102e" strokeWidth="3" d="M0 0l60 40M60 0L0 40" />
      <path stroke="#fff" strokeWidth="14" d="M30 0v40M0 20h60" />
      <path stroke="#c8102e" strokeWidth="8" d="M30 0v40M0 20h60" />
    </>
  ),
};

export function LangSwitch() {
  const { lang, setLang } = useLang();
  return (
    <div className="langs">
      {[
        ["fr", "Français"],
        ["en", "English"],
      ].map(([code, label]) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-label={label}
          title={label}
          aria-pressed={lang === code}
          onClick={() => setLang(code)}
        >
          <svg viewBox="0 0 60 40" aria-hidden="true">
            {FLAGS[code]}
          </svg>
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
