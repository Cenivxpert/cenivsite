import { useRef, useState, type PointerEvent } from "react";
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
  ["blog-etudes", "blog", "Une étudiante prépare son dossier pour partir étudier à l’étranger.", "A student prepares her application to study abroad.", "طالبة تجهّز طلبها للدراسة في الخارج."],
  ["blog-entreprendre", "blog", "Une entrepreneure malgache prépare le lancement de son activité.", "A Malagasy entrepreneur prepares to launch her business.", "رائدة أعمال من مدغشقر تستعد لإطلاق مشروعها."],
  ["news-marrakech", "news", "Reportage de terrain dans un marché de Marrakech pour Ceniv News sur Facebook.", "Field reporting at a Marrakech market for Ceniv News on Facebook.", "تغطية ميدانية في سوق بمراكش لصالح Ceniv News على فيسبوك."],
  ["news-bourses", "news", "Vérification des sources sur des bourses en Irlande et à Singapour pour Ceniv News sur X.", "Fact-checking scholarship sources for Ireland and Singapore for Ceniv News on X.", "التحقق من مصادر المعلومات حول منح دراسية في أيرلندا وسنغافورة لصالح Ceniv News على X."],
  ["edition-sejour", "edition", "Un couple prépare son séjour à Marrakech avec un guide numérique de Ceniv Édition.", "A couple plans their Marrakech stay with a Ceniv Édition digital guide.", "زوجان يخططان لإقامتهما في مراكش باستخدام دليل رقمي من Ceniv Édition."],
  ["edition-recherche", "edition", "Échange avec une voyageuse japonaise pour documenter un guide sur Marrakech.", "An interview with a Japanese traveler to research a guide to Marrakech.", "لقاء مع مسافرة يابانية لإعداد دليل عن مراكش."],
  ["tv-plateau", "tv", "Un entretien filmé sur le plateau de CENIV TV.", "An interview filmed in the CENIV TV studio.", "مقابلة مصوّرة في استوديو CENIV TV."],
  ["tv-montage", "tv", "Les coulisses du montage d’une émission de CENIV TV.", "Behind the scenes of editing a CENIV TV show.", "كواليس مونتاج أحد برامج CENIV TV."],
  ["albeta-croquis", "albeta", "Reconstitution du travail de croquis pour le logo MySuku.", "A recreation of the sketching process for the MySuku logo.", "إعادة تمثيل مرحلة رسم شعار MySuku."],
  ["albeta-supports", "albeta", "L’identité MySuku déclinée sur des affiches, des sacs de livraison et des vêtements.", "MySuku’s visual identity applied to posters, delivery bags and apparel.", "تطبيق هوية MySuku على الملصقات وحقائب التوصيل والملابس."],
  ["pulse-orchid", "pulse", "Scène fictive à Marrakech. L’équipe présente au fondateur et président d’Orchid Island Real Estate une analyse de publications immobilières avec Ceniv Pulse.", "Fictional scene in Marrakech. The team shows the founder and chairman of Orchid Island Real Estate how Ceniv Pulse analyzes real estate posts.", "مشهد تخيلي في مراكش. يعرض الفريق على مؤسس ورئيس Orchid Island Real Estate طريقة تحليل المنشورات العقارية باستخدام Ceniv Pulse."],
  ["pulse-valex", "pulse", "Scène fictive à Rabat. L’équipe prépare un calendrier éditorial en collaboration avec le PDG de Valex Group Inc., à l’aide de Ceniv Pulse.", "Fictional scene in Rabat. The team prepares an editorial calendar with Ceniv Pulse alongside the CEO of Valex Group Inc..", "مشهد تخيلي في الرباط. يعدّ الفريق تقويمًا تحريريًا بالتعاون مع الرئيس التنفيذي لمجموعة Valex باستخدام Ceniv Pulse."],
] as const;

function shuffleScenes() {
  const order = [...scenes];
  for (let index = order.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [order[index], order[other]] = [order[other], order[index]];
  }
  return order;
}

type GalleryDrag = {
  id: number;
  x: number;
  y: number;
  lastX: number;
  moved: boolean;
};

export default function Section11() {
  const { locale } = useSiteLanguage();
  const [order] = useState(shuffleScenes);
  const [selected, setSelected] = useState<string | null>(null);
  const english = locale === "en";
  const arabic = locale === "ar";
  const trackRef = useRef<HTMLDivElement>(null);
  const drag = useRef<GalleryDrag | null>(null);
  const suppressClick = useRef(false);

  function startDrag(event: PointerEvent<HTMLElement>) {
    if (!event.isPrimary || event.button !== 0) return;
    drag.current = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      lastX: event.clientX,
      moved: false,
    };
    suppressClick.current = false;
    event.currentTarget.dataset.pointerDown = "true";
  }

  function finishDrag(event: PointerEvent<HTMLElement>) {
    if (drag.current?.id !== event.pointerId) return;
    drag.current = null;
    delete event.currentTarget.dataset.pointerDown;
    delete event.currentTarget.dataset.dragging;
  }

  function moveDrag(event: PointerEvent<HTMLElement>) {
    const gesture = drag.current;
    const track = trackRef.current;
    if (!gesture || gesture.id !== event.pointerId || !track) return;

    if (!gesture.moved) {
      const horizontal = Math.abs(event.clientX - gesture.x);
      const vertical = Math.abs(event.clientY - gesture.y);
      if (vertical > 7 && vertical >= horizontal) {
        finishDrag(event);
        return;
      }
      if (horizontal < 7) return;
      gesture.moved = true;
      suppressClick.current = true;
      event.currentTarget.dataset.dragging = "true";
      event.currentTarget.setPointerCapture(event.pointerId);
      setSelected(null);
    }

    const delta = event.clientX - gesture.lastX;
    gesture.lastX = event.clientX;
    const [animation] = track.getAnimations();
    const duration = animation?.effect?.getTiming().duration;
    if (animation && typeof duration === "number" && typeof animation.currentTime === "number") {
      const distance = track.getBoundingClientRect().width / 2;
      const time = animation.currentTime - delta * duration / distance;
      animation.currentTime = ((time % duration) + duration) % duration;
    } else {
      event.currentTarget.scrollLeft -= delta;
    }
  }

  return (
    <section
      className="activity-gallery relative isolate w-full py-6 sm:py-8 lg:py-14"
      dir="ltr"
      aria-label={arabic ? "معرض أنشطة CENIV" : english ? "Gallery of CENIV activities" : "Galerie des activités CENIV"}
      onPointerDown={startDrag}
      onPointerMove={moveDrag}
      onPointerUp={finishDrag}
      onPointerCancel={finishDrag}
      onLostPointerCapture={(event) => {
        if (event.target === event.currentTarget) finishDrag(event);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse" && !drag.current?.moved) finishDrag(event);
      }}
      onClickCapture={(event) => {
        if (suppressClick.current && event.detail !== 0) {
          suppressClick.current = false;
          event.stopPropagation();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setSelected(null);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") setSelected(null);
      }}
    >
      <div aria-hidden="true" className="ceniv-stage-grid pointer-events-none absolute inset-0 -z-10" />
      <div ref={trackRef} className="activity-gallery__track" data-paused={selected !== null}>
        {[false, true].map((duplicate) => (
          <div className="activity-gallery__group" key={String(duplicate)} aria-hidden={duplicate || undefined}>
            {order.map(([slug, activity, french, englishCaption, arabicCaption], index) => {
              const { name, color } = activities[activity];
              const caption = arabic ? arabicCaption : english ? englishCaption : french;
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
                  <img src={`/activity-gallery/${slug}.webp`} alt="" draggable={false} width="1200" height={activity === "pulse" ? 900 : 675}
                    loading={index < 4 && !duplicate ? "eager" : "lazy"} decoding="async" />
                  <span dir={arabic ? "rtl" : "ltr"} className="activity-gallery__text">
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
