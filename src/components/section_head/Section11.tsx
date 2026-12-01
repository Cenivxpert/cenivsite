import { useState } from "react";
import { useSiteLanguage } from "../../hooks/useSiteLanguage";
import "./Section11.css";

const activities = {
  blog: { name: "Ceniv Blog", color: "#a785ff" },
  news: { name: "Ceniv News", color: "#e8b755" },
  edition: { name: "Ceniv Édition", color: "#8cc4a2" },
  tv: { name: "CENIV TV", color: "#ff819f" },
  albeta: { name: "Ceniv Albeta Design", color: "#70caff" },
  pulse: { name: "Ceniv Pulse", color: "#a3a4ff" },
};

const scenes = [
  ["blog-etudes", "blog", "Une étudiante prépare son dossier pour partir étudier à l’étranger.", "A student prepares her application to study abroad."],
  ["blog-entreprendre", "blog", "Une entrepreneure malgache prépare le lancement de son activité.", "A Malagasy entrepreneur prepares to launch her business."],
  ["news-marrakech", "news", "Reportage de terrain dans un marché de Marrakech pour Ceniv News sur Facebook.", "Field reporting at a Marrakech market for Ceniv News on Facebook."],
  ["news-bourses", "news", "Vérification des sources sur des bourses en Irlande et à Singapour pour Ceniv News sur X.", "Fact-checking scholarship sources for Ireland and Singapore for Ceniv News on X."],
  ["edition-sejour", "edition", "Un couple prépare son séjour à Marrakech avec un guide numérique de Ceniv Édition.", "A couple plans their Marrakech stay with a Ceniv Édition digital guide."],
  ["edition-recherche", "edition", "Échange avec une voyageuse japonaise pour documenter un guide sur Marrakech.", "An interview with a Japanese traveler to research a guide to Marrakech."],
  ["tv-plateau", "tv", "Un entretien filmé sur le plateau de CENIV TV.", "An interview filmed in the CENIV TV studio."],
  ["tv-montage", "tv", "Les coulisses du montage d’une émission de CENIV TV.", "Behind the scenes of editing a CENIV TV show."],
  ["albeta-croquis", "albeta", "Reconstitution du travail de croquis pour le logo MySuku.", "A recreation of the sketching process for the MySuku logo."],
  ["albeta-supports", "albeta", "L’identité MySuku déclinée sur des affiches, des sacs de livraison et des vêtements.", "MySuku’s visual identity applied to posters, delivery bags and apparel."],
  ["pulse-orchid", "pulse", "Scène fictive à Marrakech. L’équipe présente à Mohamed Dekkak une analyse de publications immobilières avec Ceniv Pulse.", "Fictional scene in Marrakech. The team shows Mohamed Dekkak how Ceniv Pulse analyzes real estate posts."],
  ["pulse-valex", "pulse", "Scène fictive à Rabat. L’équipe prépare un calendrier éditorial avec Ceniv Pulse en présence d’Ali Ouziame.", "Fictional scene in Rabat. The team prepares an editorial calendar with Ceniv Pulse alongside Ali Ouziame."],
] as const;

function shuffleScenes() {
  const order = [...scenes];
  for (let index = order.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [order[index], order[other]] = [order[other], order[index]];
  }
  return order;
}

export default function Section11() {
  const { locale } = useSiteLanguage();
  const [order] = useState(shuffleScenes);
  const [selected, setSelected] = useState<string | null>(null);
  const english = locale === "en";

  return (
    <section
      className="activity-gallery w-full py-8 sm:py-12 lg:py-14"
      aria-label={english ? "Gallery of CENIV activities" : "Galerie des activités CENIV"}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setSelected(null);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") setSelected(null);
      }}
    >
      <div className="activity-gallery__track" data-paused={selected !== null}>
        {[false, true].map((duplicate) => (
          <div className="activity-gallery__group" key={String(duplicate)} aria-hidden={duplicate || undefined}>
            {order.map(([slug, activity, french, englishCaption], index) => {
              const { name, color } = activities[activity];
              const caption = english ? englishCaption : french;
              return (
                <button
                  key={slug}
                  type="button"
                  tabIndex={duplicate ? -1 : undefined}
                  className="activity-gallery__card"
                  aria-label={name}
                  aria-describedby={duplicate ? undefined : `activity-gallery-${slug}`}
                  aria-expanded={selected === slug}
                  onClick={() => setSelected((current) => current === slug ? null : slug)}
                >
                  <img src={`/activity-gallery/${slug}.webp`} alt="" width="1200" height="675"
                    loading={index < 4 && !duplicate ? "eager" : "lazy"} decoding="async" />
                  <span className="activity-gallery__text">
                    <strong style={{ color }}>{name}</strong>
                    <span className="activity-gallery__caption" id={duplicate ? undefined : `activity-gallery-${slug}`}>
                      {caption}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
}
