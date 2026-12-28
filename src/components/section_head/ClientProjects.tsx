import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSiteLanguage } from '../../hooks/useSiteLanguage';
import './ClientProjects.css';

const assets = '/client-projects/rafia/';
const rafiaOfficialUrl = 'https://rafiarestaurant.com/';
const rafiaHolidayUrl = 'https://rafiarestaurant.com/pour-les-fetes/';
const views = [
  { key: 'website', desktop: 'official-home-desktop.jpg', mobile: 'home-mobile.webp' },
  { key: 'manager', desktop: 'manager-desktop.webp', mobile: 'manager-mobile.webp' },
  { key: 'menu', desktop: 'menu-desktop.webp', mobile: 'language-mobile.webp' },
] as const;

const copy = {
  fr: {
    heading: 'Projets clients', intro: 'Des solutions numériques pensées pour les besoins réels de nos clients.',
    meta: '01 / RESTAURATION · 2026', status: 'En ligne', location: 'Marrakech, Maroc',
    description: 'Site officiel de Rafia Restaurant Rooftop à Marrakech, carte en 16 langues, réservations et application de gestion du service.',
    titles: ['Site vitrine', 'Rafia Manager', 'Menu digital & QR'],
    captions: ['Accueil, découverte et réservation', 'Tables, commandes et suivi du service', 'Carte interactive en 16 langues'],
    details: ['Un site responsive pour découvrir le restaurant et demander une réservation.', 'Un espace de gestion pour centraliser les tables, accepter les commandes et suivre le service.', 'Un parcours sur table accessible par QR code, avec sélection des plats et demandes particulières.'],
    services: ['Conception UI/UX', 'Développement web', 'Digitalisation du service'],
    choose: 'Choisir un aperçu', desktop: 'Ordinateur', mobile: 'Mobile', discover: 'Découvrir le projet', close: 'Réduire le projet',
    note: 'Projet réalisé pour un établissement indépendant. Captures réelles du domaine officiel (21 décembre 2026) et des tests mobiles ; données de démonstration dans le Manager.',
    visit: 'Visiter le site officiel', holiday: 'Pour les fêtes', holidayKicker: 'CAMPAGNE SAISONNIÈRE · 2026–2027', holidayDescription: 'Une page multilingue pour Noël et le Nouvel An : parallax, galerie, quatre formules et réservation dédiée avec choix des menus.', holidayVisit: 'Découvrir la page festive', menuVisit: 'Voir la carte digitale', contact: 'Parlons de votre projet',
  },
  en: {
    heading: 'Client projects', intro: 'Digital solutions built around the real needs of our clients.',
    meta: '01 / HOSPITALITY · 2026', status: 'Live', location: 'Marrakech, Morocco',
    description: 'Official website for Rafia Restaurant Rooftop in Marrakech, a 16-language menu, reservations and service management.',
    titles: ['Restaurant website', 'Rafia Manager', 'Digital menu & QR'],
    captions: ['Home, discovery and reservations', 'Tables, orders and service tracking', 'Interactive menu in 16 languages'],
    details: ['A responsive website for discovering the restaurant and requesting a reservation.', 'A management interface to centralise tables, accept orders and track service.', 'A QR-enabled table experience with dish selection and special requests.'],
    services: ['UI/UX design', 'Web development', 'Service digitalisation'],
    choose: 'Choose a preview', desktop: 'Desktop', mobile: 'Mobile', discover: 'Explore the project', close: 'Collapse project',
    note: 'Built for an independent restaurant. Actual screenshots of the official website (21 December 2026) and mobile testing; demonstration data in Manager.',
    visit: 'Visit the official website', holiday: 'Festive season', holidayKicker: 'SEASONAL CAMPAIGN · 2026–2027', holidayDescription: 'A multilingual Christmas and New Year landing page: parallax, gallery, four set menus and dedicated booking with menu selection.', holidayVisit: 'Explore the festive page', menuVisit: 'View digital menu', contact: 'Let’s discuss your project',
  },
  ar: {
    heading: 'مشاريع العملاء', intro: 'حلول رقمية مصممة لتلبية الاحتياجات الحقيقية لعملائنا.',
    meta: '01 / المطاعم · 2026', status: 'متاح الآن', location: 'مراكش، المغرب',
    description: 'الموقع الرسمي لمطعم Rafia Rooftop في مراكش، قائمة بـ 16 لغة، الحجز وإدارة الخدمة.',
    titles: ['موقع المطعم', 'Rafia Manager', 'القائمة الرقمية ورمز QR'],
    captions: ['الصفحة الرئيسية والتعريف والحجز', 'الطاولات والطلبات ومتابعة الخدمة', 'قائمة تفاعلية بـ 16 لغة'],
    details: ['موقع متجاوب للتعرف على المطعم وطلب الحجز.', 'واجهة لإدارة الطاولات وقبول الطلبات ومتابعة الخدمة.', 'تجربة طلب على الطاولة عبر رمز QR مع اختيار الأطباق والطلبات الخاصة.'],
    services: ['تصميم واجهة وتجربة المستخدم', 'تطوير الويب', 'رقمنة الخدمة'],
    choose: 'اختر معاينة', desktop: 'حاسوب', mobile: 'هاتف', discover: 'اكتشف المشروع', close: 'طي تفاصيل المشروع',
    note: 'مشروع لمطعم مستقل. لقطات فعلية من الموقع الرسمي (21 ديسمبر 2026) واختبارات الهاتف؛ بيانات تجريبية في واجهة الإدارة.',
    visit: 'زيارة الموقع الرسمي', holiday: 'موسم الأعياد', holidayKicker: 'حملة موسمية · 2026–2027', holidayDescription: 'صفحة متعددة اللغات لعيد الميلاد ورأس السنة: تأثير التمرير، معرض للصور، أربع قوائم وحجز مخصص مع اختيار الوجبات.', holidayVisit: 'اكتشف صفحة الأعياد', menuVisit: 'عرض القائمة الرقمية', contact: 'لنتحدث عن مشروعك',
  },
};

function Devices({ index, labels }: { index: number; labels: typeof copy.fr }) {
  const view = views[index];
  return <div className="client-devices" dir="ltr">
    <div className="client-monitor"><img src={assets + view.desktop} alt={labels.titles[index] + ' — ' + labels.desktop} loading="lazy" decoding="async" /></div>
    <div className="client-phone"><img src={assets + view.mobile} alt={labels.titles[index] + ' — ' + labels.mobile} loading="lazy" decoding="async" /></div>
  </div>;
}

export default function ClientProjects() {
  const { locale, localizedPath } = useSiteLanguage();
  const labels = copy[locale];
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState(false);
  return <section className="client-projects" id="projets-clients" aria-labelledby="client-heading">
    <div aria-hidden="true" className="ceniv-stage-grid pointer-events-none absolute inset-0 -z-10" />
    <div className="client-project-inner">
      <div className="client-heading">
        <h2 id="client-heading">{labels.heading}</h2>
        <p>{labels.intro}</p>
      </div>
      <article className="client-feature" aria-labelledby="client-rafia">
        <div className="client-feature-heading">
          <div>
            <p className="client-kicker">{labels.meta}</p>
            <h3 id="client-rafia">Rafia Rooftop Restaurant</h3>
            <p className="client-location">{labels.location}</p>
            <p>{labels.description}</p>
          </div>
          <span className="client-status">{labels.status}</span>
        </div>
        <div className="client-fan" aria-label={labels.choose} dir="ltr">
          {views.map((view, index) => <button key={view.key} type="button" className={`client-preview client-${view.key} client-pos-${(index-active+3)%3}`} onClick={() => setActive(index)} aria-pressed={active===index} aria-label={labels.titles[index]} dir={locale==='ar'?'rtl':'ltr'}>
            <strong>{labels.titles[index]}</strong>
            <Devices index={index} labels={labels}/>
            <span>{labels.captions[index]}</span>
          </button>)}
        </div>
        <div className="client-fan-controls" role="group" aria-label={labels.choose}>
          {views.map((view,index)=><button type="button" key={view.key} aria-pressed={index===active} onClick={()=>setActive(index)}>{labels.titles[index]}</button>)}
        </div>
        <div className="client-mobile-stack">
          {views.map((view,index)=><div key={view.key} className={`client-preview client-${view.key}`}><strong>{labels.titles[index]}</strong><Devices index={index} labels={labels}/><span>{labels.captions[index]}</span></div>)}
        </div>
        <section className="client-campaign"><img src={assets + 'official-holidays-desktop.jpg'} srcSet={`${assets}official-holidays-800.webp 800w, ${assets}official-holidays-desktop.jpg 1348w`} sizes="(max-width: 767px) 90vw, 600px" alt={labels.holiday + ' — Rafia Restaurant'} loading="lazy" decoding="async"/><div><p className="client-kicker">{labels.holidayKicker}</p><h4>{labels.holiday}</h4><p>{labels.holidayDescription}</p><a href={rafiaHolidayUrl} target="_blank" rel="noopener noreferrer">{labels.holidayVisit} ↗</a></div></section>
        <div className="client-actions">
          <ul className="client-tags">{labels.services.map(service=><li key={service}>{service}</li>)}</ul>
          <div className="flex w-full flex-wrap gap-2 md:w-auto">
            <button type="button" className="btn client-cta" aria-expanded={expanded} aria-controls="rafia-project-details" onClick={()=>setExpanded(value=>!value)}>
              <span aria-hidden="true" className="client-arrow">{expanded?'−':'↗'}</span>{expanded?labels.close:labels.discover}
            </button>
            <a className="btn client-cta" href={rafiaOfficialUrl} target="_blank" rel="noopener noreferrer">
              <span aria-hidden="true" className="client-arrow">↗</span>{labels.visit}
            </a>
            <a className="btn client-cta" href="https://rafiarestaurant.com/menu/carte/" target="_blank" rel="noopener noreferrer">{labels.menuVisit} ↗</a>
          </div>
        </div>
        <div id="rafia-project-details" hidden={!expanded} className="client-details">
          {views.map((view,index)=><div key={view.key}><h4>{labels.titles[index]}</h4><p>{labels.details[index]}</p></div>)}
          <Link className="client-contact rounded-full" to={localizedPath('/contact-pro')}>{labels.contact}</Link>
        </div>
        <p className="client-note">{labels.note}</p>
      </article>
    </div>
  </section>;
}
