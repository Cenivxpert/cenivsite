import { useState } from "react";
import { Helmet } from "react-helmet-async";
import Lightbox from "yet-another-react-lightbox";
import Video from "yet-another-react-lightbox/plugins/video";
import "yet-another-react-lightbox/styles.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useSiteLanguage } from "../hooks/useSiteLanguage";

const archive = "/press/photos-video-hd/";
const photos = [
  ["Ceniv-&-Centrafric-Community.jpg", "CENIV et Centrafric Community", "CENIV and Centrafric Community", "CENIV ومجتمع أفريقيا الوسطى"],
  ["Ceniv-coding.jpg", "Poste de développement", "Development workstation", "محطة تطوير الويب"],
  ["Studio-Ceniv-2-Goodies.jpg", "Matériel de tournage", "Filming equipment", "معدات التصوير"],
];
const videos = [
  ["Studio-Ceniv-1-work.mp4", "En production au studio", "In production at the studio", "الإنتاج داخل الاستوديو"],
  ["Studio-Ceniv-2-Set.MP4", "Le plateau du studio", "The studio set", "منصة التصوير"],
];

export default function PhotosGallery() {
  const { locale } = useSiteLanguage();
  const english = locale === "en";
  const arabic = locale === "ar";
  const [filter, setFilter] = useState<"photos" | "videos">("photos");
  const [index, setIndex] = useState(-1);
  const title = arabic ? "معرض الصور والفيديو" : english ? "Media gallery" : "Galerie photo et vidéo";
  const description = arabic ? "اكتشف استوديو CENIV وأعمالها الإبداعية ومجتمعها بالصور والفيديو." : english ? "Explore CENIV’s studio, creative work and community in photos and videos." : "Découvrez le studio, les créations et la communauté CENIV en photos et en vidéos.";
  const featured = arabic ? "داخل استوديو CENIV" : english ? "Inside the CENIV studio" : "Dans le studio CENIV";
  const cover = archive + "Studio-Ceniv-1.jpg";
  const media = filter === "photos" ? photos : videos;
  const mediaLabel = ([, fr, en, ar]: string[]) => arabic ? ar : english ? en : fr;
  const slides = filter === "photos"
    ? [{ src: cover, alt: featured }, ...photos.map((photo) => ({ src: archive + photo[0], alt: mediaLabel(photo) }))]
    : videos.map(([file]) => ({ type: "video" as const, sources: [{ src: archive + file, type: "video/mp4" }] }));
  const labels = arabic
    ? { Close: "إغلاق", Next: "التالي", Previous: "السابق" }
    : english
      ? undefined
      : { Close: "Fermer", Next: "Suivant", Previous: "Précédent" };

  return (
    <>
      <Helmet>
        <title>{title} | CENIV</title>
        <meta name="description" content={description} />
      </Helmet>
      <Navbar />
      <main lang={locale} className="ceniv-page-grid bg-gradient-to-br from-[#001822] via-[#002a3a] to-[#001822] pt-16 text-white">
        <div className="mx-auto max-w-6xl px-5 pb-12 pt-9 sm:px-8 sm:pt-14 lg:pb-20">
          <header className="mb-7">
            <h1 className="font-serif text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">{title}</h1>
            <p className="mt-3 max-w-[55ch] leading-relaxed text-white/90 sm:text-lg">{description}</p>
          </header>
          <button type="button" onClick={() => { setFilter("photos"); setIndex(0); }} className="relative block w-full overflow-hidden rounded-2xl border border-white/15 bg-[#082630] text-start focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
            <img src={cover} alt="" className="aspect-[4/3] w-full object-cover sm:aspect-[16/9]" />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#001822] to-transparent px-4 pb-4 pt-10 font-serif text-xl font-bold sm:px-6 sm:pb-6 sm:text-3xl">{featured}</span>
          </button>
          <div className="mb-4 mt-8 flex flex-wrap gap-2" role="group" aria-label={arabic ? "نوع الوسائط" : english ? "Media type" : "Type de média"}>
            {(["photos", "videos"] as const).map((value) => (
              <button key={value} type="button" aria-pressed={filter === value} onClick={() => setFilter(value)} className="min-h-11 rounded-full border border-white/30 px-4 text-sm font-semibold hover:bg-[#ba4b0bce] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white aria-pressed:border-[#9DE7B1] aria-pressed:bg-[#9DE7B1] aria-pressed:text-[#001822]">
                {value === "photos" ? (arabic ? "الصور" : "Photos") : arabic ? "فيديو" : english ? "Videos" : "Vidéos"}
              </button>
            ))}
          </div>
          <ul className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 sm:gap-5 md:grid-cols-3">
            {media.map((item, position) => (
              <li key={item[0]} className="min-w-0">
                <button type="button" onClick={() => setIndex(filter === "photos" ? position + 1 : position)} className="group flex h-full w-full flex-col overflow-hidden rounded-xl border border-white/15 bg-[#082630] text-start hover:border-[#f3c495] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                  {filter === "photos"
                    ? <img src={archive + item[0]} alt="" loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" />
                    : <span aria-hidden="true" className="grid aspect-[4/3] w-full place-items-center bg-gradient-to-br from-[#143d47] to-[#132037] text-3xl text-[#9DE7B1]">▶</span>}
                  <span className="block px-3 py-3 text-sm font-semibold group-hover:text-[#f3c495]">{mediaLabel(item)}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <Lightbox open={index >= 0} close={() => setIndex(-1)} index={Math.max(index, 0)} slides={slides} plugins={[Video]} labels={labels} />
      </main>
      <Footer />
    </>
  );
}
