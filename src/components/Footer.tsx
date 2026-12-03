import { useEffect, useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { createPortal } from "react-dom";
import { FaXTwitter } from "react-icons/fa6";
import { useSiteLanguage } from "../hooks/useSiteLanguage";

const chameleon = "/assets/ico/ceniv-pulse-chameleon.webp";
const linkStyle = "inline-block py-1 text-white/90 hover:text-[#f3c495] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4";

export default function Footer() {
  const { locale, localizedPath, languageUrl, changeLanguage } = useSiteLanguage();
  const english = locale === "en";
  const arabic = locale === "ar";
  const [open, setOpen] = useState(false);
  const [selectedDay, setSelectedDay] = useState(0);
  const [time, setTime] = useState("");
  const [topic, setTopic] = useState("");
  const panelId = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const close = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open) close.current?.focus();
  }, [open]);

  const closePanel = () => {
    setOpen(false);
    trigger.current?.focus();
  };

  const groups = [
    {
      title: arabic ? "التنقل" : "Navigation",
      links: [
        [arabic ? "من نحن" : english ? "About" : "À propos", localizedPath("/about")],
        [arabic ? "الأنشطة" : english ? "Activities" : "Activités", localizedPath("/branch")],
        [arabic ? "الصحافة" : english ? "Press" : "Presse", localizedPath("/press")],
        ["Contact", localizedPath("/contact")],
        [arabic ? "التواصل المهني" : english ? "Business enquiries" : "Contact pro", localizedPath("/contact-pro")],
      ],
    },
    {
      title: arabic ? "شبكات التواصل الاجتماعي" : english ? "Social media" : "Réseaux",
      social: true,
      links: [
        ["YouTube", "https://www.youtube.com/@CENIV-Diaspora", "/assets/ico/icone_réseaux/ico/youtube_logo.ico"],
        ["LinkedIn", "https://www.linkedin.com/company/ceniv-design-digital-communication", "/assets/ico/icone_réseaux/ico/linkedin_logo.ico"],
        ["Instagram", "https://www.instagram.com/ceniv_official/", "/assets/ico/icone_réseaux/ico/instagram_logo_icon_186894.ico"],
        ["X", "https://x.com/SethLolar"],
      ],
    },
    {
      title: arabic ? "المعلومات القانونية" : english ? "Legal" : "Informations légales",
      links: [
        [arabic ? "الإشعارات القانونية" : english ? "Legal notice" : "Mentions légales", localizedPath("/mentions-legales")],
        [arabic ? "السياسة التحريرية" : english ? "Editorial policy" : "Politique éditoriale", localizedPath("/politique-editoriale")],
      ],
    },
  ];

  const now = new Date();
  const days = Array.from({ length: 5 }, (_, offset) =>
    new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset, 12),
  );
  const day = days[selectedDay];
  const dateLabel = new Intl.DateTimeFormat(locale, { dateStyle: "full" });
  const weekdayLabel = new Intl.DateTimeFormat(locale, { weekday: "short" });
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const [hours, minutes] = time.split(":").map(Number);
  const proposedDate = new Date(day);
  proposedDate.setHours(hours, minutes, 0, 0);
  const validTime = time !== "" && proposedDate > now;
  const subject = arabic ? "طلب مكالمة مدتها 15 دقيقة مع CENIV" : english ? "15-minute call request for CENIV" : "Demande d’appel de 15 minutes avec CENIV";
  const emailBody = english
    ? `Hello CENIV,\n\nI’d like to request a 15-minute call.\n\nProposed date: ${dateLabel.format(day)}\nTime: ${time} (${timeZone})\nProject or topic: ${topic.trim()}\n\nPlease let me know if this time works for you.\n\nThank you!`
    : `Bonjour CENIV,\n\nJe souhaite proposer un appel de 15 minutes.\n\nDate proposée : ${dateLabel.format(day)}\nHeure : ${time} (${timeZone})\nProjet ou sujet : ${topic.trim()}\n\nPouvez-vous me confirmer si ce créneau vous convient ?\n\nMerci !`;
  const callLink = validTime
    ? `mailto:cenivxpert.mk96@outlook.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(emailBody)}`
    : undefined;

  return (
    <footer className="relative isolate border-t border-white/15 bg-[#001822] text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_bottom_left,#0b6263_0%,transparent_62%),radial-gradient(ellipse_at_bottom_right,#9b603c_0%,transparent_55%)]" />
      <div aria-hidden="true" className="ceniv-stage-grid pointer-events-none absolute inset-0 -z-10" />
      <div className="mx-auto max-w-7xl px-5 pt-7 sm:px-8 lg:pt-12 max-sm:pt-6">
        <div className="grid grid-cols-1 gap-x-5 gap-y-6 lg:grid-cols-3">
          {groups.map(({ title, links, social }, index) => (
            <nav key={title} aria-label={title}>
              <h2 className="mb-2 text-sm font-semibold text-[#f3c495]">{title}</h2>
              <ul className={social ? "flex flex-wrap gap-1 sm:gap-2" : index === 0 ? "grid grid-cols-2 gap-x-3 gap-y-1 min-[380px]:grid-cols-3 lg:block lg:space-y-1" : "flex flex-wrap gap-x-5 gap-y-1 lg:block lg:space-y-1"}>
                {links.map(([label, href, icon]) => (
                  <li key={href}>
                    {social ? (
                      <a href={href} aria-label={label} title={label} className="grid h-11 w-11 place-items-center rounded-full transition-colors hover:bg-[#ba4b0bce] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
                        {icon ? (
                          <img src={icon} alt="" width={28} height={28} className="h-7 w-7 object-contain" />
                        ) : (
                          <span aria-hidden="true" className="grid h-7 w-7 place-items-center rounded-full bg-white text-black">
                            <FaXTwitter className="h-4 w-4" />
                          </span>
                        )}
                      </a>
                    ) : (
                      <Link className={linkStyle} to={href}>{label}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-5 lg:mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/20 pt-3 text-sm">
          <span>© {new Date().getFullYear()} CENIV</span>
          <span>{arabic ? "مراكش، المغرب" : english ? "Marrakech, Morocco" : "Marrakech, Maroc"}</span>
          <div className="flex items-center gap-2" aria-label={arabic ? "اللغة" : english ? "Language" : "Langue"}>
            {(["fr", "en", "ar"] as const).map((lang) => (
              <Link key={lang} to={languageUrl(lang)} lang={lang} aria-current={locale === lang ? "true" : undefined} onClick={() => changeLanguage(lang)} className={`rounded-full px-3 py-1 focus-visible:outline ${locale === lang ? "bg-white text-[#001822]" : "hover:bg-white/15"}`}>{lang.toUpperCase()}</Link>
            ))}
          </div>
          <button type="button" className={`${linkStyle} md:ml-auto`} onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}>
            {arabic ? "العودة إلى الأعلى ↑" : english ? "Back to top ↑" : "Retour en haut ↑"}
          </button>
        </div>
        <div aria-hidden="true" className="pointer-events-none select-none overflow-hidden pb-5 pt-3 lg:pb-7 lg:pt-4 font-serif text-[clamp(3rem,14vw,11rem)] font-bold leading-none tracking-[0.05em] text-white/25">
          CENIV
        </div>
      </div>

      {createPortal(
        <div
          className="fixed z-40 flex flex-col items-end gap-3 text-white"
          style={{ right: "max(1rem, env(safe-area-inset-right))", bottom: "max(1rem, env(safe-area-inset-bottom))" }}
          onKeyDown={(event) => {
            if (open && event.key === "Escape") closePanel();
          }}
        >
          <div id={panelId} hidden={!open} className="relative isolate max-h-[calc(100dvh-6rem)] w-[min(22rem,calc(100vw-2rem))] overflow-y-auto rounded-2xl border border-[#d4a373]/45 bg-[#092c37] p-5 shadow-2xl">
            <div aria-hidden="true" className="ceniv-stage-grid pointer-events-none absolute inset-0 -z-10 [--ceniv-grid-step:52px]" />
            <div className="mb-3 flex items-center justify-between gap-3">
              <h2 className="font-serif text-xl font-bold">{arabic ? "مساعد CENIV" : english ? "CENIV Agent" : "Agent CENIV"}</h2>
              <button type="button" ref={close} onClick={closePanel} aria-label={arabic ? "إغلاق" : english ? "Close" : "Fermer"} className="grid h-11 w-11 place-items-center rounded-full text-2xl hover:bg-white/10 focus-visible:outline">×</button>
            </div>
            <p className="text-sm leading-relaxed text-white/90">
              {arabic ? "اقترح موعدًا لمكالمة مدتها 15 دقيقة. سنؤكد الموعد بالبريد الإلكتروني." : english ? "Propose a time for a 15-minute call. We’ll confirm by email." : "Proposez un créneau pour un appel de 15 minutes. Nous vous le confirmerons par e-mail."}
            </p>
            <fieldset className="mt-4">
              <legend className="mb-2 text-sm font-semibold">{arabic ? "اختر يومًا" : english ? "Choose a day" : "Choisir un jour"}</legend>
              <div className="grid grid-cols-5 gap-1.5">
                {days.map((date, index) => (
                  <label key={index} className="min-w-0 cursor-pointer">
                    <input className="peer sr-only" type="radio" name={panelId} checked={selectedDay === index}
                      onChange={() => setSelectedDay(index)} aria-label={dateLabel.format(date)} />
                    <span className="grid min-h-12 place-content-center gap-0.5 rounded-lg border border-white/20 text-center text-xs peer-checked:border-[#f3c495] peer-checked:bg-[#f3c495]/15 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-[#f3c495]">
                      <span>{weekdayLabel.format(date)}</span>
                      <strong className="text-sm">{date.getDate()}</strong>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
            <label className="mt-4 block text-sm font-semibold">
              {arabic ? "الوقت" : english ? "Time" : "Heure"} <span className="font-normal text-white/75">({timeZone})</span>
              <input type="time" value={time} onChange={(event) => setTime(event.target.value)}
                className="mt-1 block min-h-11 w-full min-w-0 rounded-lg border border-white/25 bg-[#001822] px-3 text-white [color-scheme:dark] focus-visible:outline focus-visible:outline-[#f3c495]" />
            </label>
            {time && !validTime && (
              <p role="status" className="mt-1 text-xs text-[#f3c495]">{arabic ? "اختر موعدًا لاحقًا." : english ? "Choose a time in the future." : "Choisissez une heure à venir."}</p>
            )}
            <label className="mt-3 block text-sm font-semibold">
              {arabic ? "المشروع أو الموضوع (اختياري)" : english ? "Project or topic (optional)" : "Projet ou sujet (facultatif)"}
              <input type="text" value={topic} maxLength={200} onChange={(event) => setTopic(event.target.value)}
                className="mt-1 block min-h-11 w-full rounded-lg border border-white/25 bg-[#001822] px-3 text-white focus-visible:outline focus-visible:outline-[#f3c495]" />
            </label>
            <a href={callLink} aria-disabled={!callLink}
              className="mt-4 inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-[#f3c495] px-4 py-2 text-center font-semibold text-[#001822] hover:bg-[#ba4b0bce] hover:text-white focus-visible:outline focus-visible:outline-offset-4 aria-disabled:cursor-not-allowed aria-disabled:opacity-55">
              {arabic ? "إرسال الطلب بالبريد الإلكتروني" : english ? "Send request by email" : "Envoyer la demande par e-mail"}
            </a>
          </div>
          <button type="button" ref={trigger} onClick={() => setOpen(!open)} aria-expanded={open} aria-controls={panelId} aria-label={arabic ? "مساعد CENIV — طلب مكالمة" : english ? "CENIV Agent — call request" : "Agent CENIV — demande d’appel"} className="relative isolate grid h-14 w-14 place-items-center rounded-full border border-[#d4a373] bg-[#123946] shadow-lg hover:bg-[#ba4b0bce] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 sm:h-16 sm:w-16">
            <span aria-hidden="true" className="ceniv-stage-grid pointer-events-none absolute inset-0 -z-10 rounded-full [--ceniv-grid-step:22px]" />
            <img src={chameleon} alt="" width={50} height={50} className="h-12 w-12 object-contain" />
          </button>
        </div>,
        document.body,
      )}
    </footer>
  );
}
