import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useSiteLanguage } from "../hooks/useSiteLanguage";

const pressEmail = "contact@cenivxpert.com";

export default function PressKit() {
  const { locale, localizedPath } = useSiteLanguage();
  const english = locale === "en";
  const arabic = locale === "ar";
  const title = arabic ? "الصحافة والإعلام" : english ? "Press and media" : "Presse et médias";
  const description = arabic ? "CENIV منصة إعلامية وإبداعية للجاليات الأفريقية. تواصل مع فريقنا لإجراء مقابلة أو الحصول على مواد صحفية." : english
    ? "CENIV is a creative media platform for the African diaspora. For interviews and press materials, contact the CENIV team."
    : "CENIV est une plateforme créative et média pour la diaspora africaine. Pour une interview ou des ressources presse, contactez l’équipe CENIV.";
  const subject = arabic ? "طلب الملف الصحفي لـ CENIV" : english ? "CENIV press kit request" : "Demande de dossier de presse CENIV";
  const requestUrl = `mailto:${pressEmail}?subject=${encodeURIComponent(subject)}`;

  return (
    <>
      <Helmet>
        <title>{title} | CENIV</title>
        <meta name="description" content={description} />
      </Helmet>
      <Navbar />
      <main lang={locale} className="ceniv-page-grid bg-gradient-to-br from-[#001822] via-[#002a3a] to-[#001822] pt-16 text-white">
        <section aria-labelledby="press-heading" className="relative overflow-hidden">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_15%_0%,#1b9d9633,transparent_60%),radial-gradient(ellipse_at_95%_70%,#f2746430,transparent_55%)]" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-5 py-10 sm:px-8 sm:py-14 lg:grid-cols-[1.25fr_1fr] lg:gap-16 lg:py-20">
            <div>
              <h1 id="press-heading" className="font-serif text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">{title}</h1>
              <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-white/90 sm:text-lg">{description}</p>
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                <a href={requestUrl} className="inline-flex min-h-11 items-center gap-2.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#15172e] hover:bg-[#ba4b0bce] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                  <span aria-hidden="true" className="inline-grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#9DE7B1] text-base leading-none text-[#16452A]">↗</span>
                  {arabic ? "اطلب الملف الصحفي" : english ? "Request the press kit" : "Demander le dossier de presse"}
                </a>
                <a href={english ? "/press/ceniv-press-en.pdf" : "/press/ceniv-press-fr.pdf"} download className="inline-flex min-h-11 items-center rounded text-sm underline underline-offset-4 hover:text-[#f3c495] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
                  {arabic ? "تنزيل الملف الصحفي (PDF، بالفرنسية)" : english ? "Download the press kit (PDF)" : "Télécharger le dossier de presse (PDF)"}
                </a>
                <a href="#press-contact" className="inline-flex min-h-11 items-center rounded text-sm underline underline-offset-4 hover:text-[#f3c495] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
                  {arabic ? "التواصل الصحفي" : english ? "Press contact" : "Contact presse"}
                </a>
              </div>
            </div>
            <figure className="overflow-hidden rounded-2xl border border-white/15 bg-[#082630] shadow-xl">
              <img src="/press/photos-video-hd/Studio-Ceniv-1.jpg" alt="" className="aspect-[3/2] w-full object-cover" />
              <figcaption className="px-4 py-3 text-sm text-[#f3c495]">{arabic ? "استوديو CENIV · صورة من الأرشيف" : english ? "CENIV studio · Archive photo" : "Studio CENIV · Photo d’archive"}</figcaption>
            </figure>
          </div>
        </section>
        <section id="press-contact" aria-labelledby="press-contact-heading" className="mx-auto max-w-6xl scroll-mt-6 px-5 pb-10 sm:px-8 sm:pb-14">
          <div className="rounded-2xl border border-white/15 bg-[#082630] p-5 sm:p-8">
            <h2 id="press-contact-heading" className="font-serif text-2xl font-bold sm:text-3xl">{arabic ? "التواصل الصحفي" : english ? "Press contact" : "Contact presse"}</h2>
            <a href={requestUrl} className="mt-3 inline-block max-w-full break-all rounded text-[#f3c495] underline underline-offset-4 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">{pressEmail}</a>
            <p className="mt-4 text-sm text-white/85">
              <Link to={localizedPath("/about")} className="rounded underline underline-offset-4 hover:text-[#f3c495] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">{arabic ? "عن CENIV" : english ? "About CENIV" : "À propos de CENIV"}</Link>
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
