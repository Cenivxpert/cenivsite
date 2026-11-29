import { useEffect } from 'react'
import HomeHero from '../components/HomeHero'
import { Helmet } from 'react-helmet-async'
import { Link, NavLink, Navigate, useLocation } from 'react-router-dom'

const activities = [
  { name: 'Ceniv News', fr: 'L’actualité qui concerne les diasporas africaines.', en: 'News that matters to African diaspora communities.', url: 'https://www.facebook.com/cenivnews', action: ['Suivre sur Facebook', 'Follow on Facebook'] },
  { name: 'CENIV TV', fr: 'Des vidéos sur l’actualité, les parcours et le divertissement.', en: 'Videos covering current affairs, personal journeys and entertainment.', url: 'https://www.youtube.com/@CENIV-Diaspora', action: ['Voir la chaîne YouTube', 'Watch on YouTube'] },
  { name: 'Ceniv Blog', fr: 'Des articles et des ressources sur les études, le travail et l’entrepreneuriat.', en: 'Articles and resources on education, work and entrepreneurship.' },
  { name: 'Ceniv Albeta Design', fr: 'Identités visuelles, affiches et supports pour les réseaux sociaux.', en: 'Visual identities, posters and social media design.', url: 'https://www.facebook.com/CenivAlbetaDesign/', action: ['Voir la page Design', 'Visit the Design page'] },
  { name: 'Ceniv Pulse', fr: 'Un outil pour auditer et gérer sa présence sur les réseaux sociaux.', en: 'A tool for auditing and managing your social media presence.', url: 'https://ceniv-pulse.cenivxpert.com/', action: ['Découvrir Pulse', 'Explore Pulse'] },
  { name: 'Ceniv Édition', fr: 'Des guides numériques de voyage et des guides pratiques.', en: 'Digital travel guides and practical publications.', url: 'https://ceniv-editions.cenivxpert.com/', action: ['Consulter le catalogue', 'Browse the catalogue'] },
]

const routes = {
  home: { fr: '/', en: '/en', labels: ['Accueil', 'Home'] },
  activities: { fr: '/branch', en: '/en/activities', labels: ['Activités', 'Activities'] },
  about: { fr: '/about', en: '/en/about', labels: ['À propos', 'About'] },
  press: { fr: '/press', en: '/en/press', labels: ['Presse', 'Press'] },
  contact: { fr: '/contact', en: '/en/contact', labels: ['Contact', 'Contact'] },
  missing: { fr: '/page-introuvable', en: '/en/not-found', labels: ['Page introuvable', 'Page not found'] },
} as const

type Page = keyof typeof routes
type Locale = 'fr' | 'en'
const preferenceKey = 'ceniv-language'
const email = 'cenivxpert.mk96@outlook.com'

function initialLanguage(): Locale {
  try {
    const saved = localStorage.getItem(preferenceKey)
    if (saved === 'fr' || saved === 'en') return saved
  } catch {
    // The site remains usable when browser storage is unavailable.
  }
  return navigator.language.toLowerCase().startsWith('en') ? 'en' : 'fr'
}

export default function Vitrine({ page, locale }: { page: Page; locale: Locale }) {
  const { pathname, search, hash } = useLocation()
  const french = locale === 'fr'
  const languageIndex = french ? 0 : 1
  const otherLocale = french ? 'en' : 'fr'
  const heading = french ? 'Pour la diaspora africaine, partout dans le monde' : 'For the African diaspora, wherever you live'
  const description = french
    ? 'CENIV rend l’information et les opportunités plus accessibles et donne de la visibilité aux talents et aux initiatives africaines.'
    : 'CENIV makes information and opportunities easier to find and brings African talent and initiatives to a wider audience.'

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  if (page === 'home' && pathname === '/' && !new URLSearchParams(search).has('lang') && initialLanguage() === 'en') {
    return <Navigate to={'/en' + search + hash} replace />
  }

  const title = page === 'home' ? heading : routes[page].labels[languageIndex]
  const languageLink = routes[page][otherLocale] + (otherLocale === 'fr' && page === 'home' ? '?lang=fr' : '')

  return (
    <div className="min-h-screen bg-[#001822] text-white">
      <Helmet htmlAttributes={{ lang: locale }}>
        <title>{title} | CENIV</title>
        <meta name="description" content={description} />
      </Helmet>
      <a className="sr-only focus:not-sr-only" href="#contenu">{french ? 'Aller au contenu' : 'Skip to content'}</a>
      <header className="border-b border-white/15">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-5">
          <Link className="text-xl font-bold tracking-widest" to={routes.home[locale]}><img src="/assets/ico/ceniv_logo_rev_white2.png" alt="CENIV" className="h-9 w-auto object-contain" /></Link>
          <nav aria-label={french ? 'Navigation principale' : 'Main navigation'} className="order-last flex w-full flex-wrap gap-x-5 gap-y-3 text-sm md:order-none md:w-auto">
            {(Object.keys(routes) as Page[]).filter(key => key !== 'missing').map(key => (
              <NavLink key={key} end to={routes[key][locale]} className={({ isActive }) => isActive ? 'text-[#efd0a8] underline underline-offset-4' : 'hover:text-[#efd0a8]'}>
                {routes[key].labels[languageIndex]}
              </NavLink>
            ))}
          </nav>
          <Link to={languageLink} lang={otherLocale} className="rounded-full border border-white/30 px-4 py-2 text-sm hover:border-[#efd0a8]" onClick={() => {
            try { localStorage.setItem(preferenceKey, otherLocale) } catch { /* The URL also selects the language. */ }
          }}>{french ? 'English' : 'Français'}</Link>
        </div>
      </header>
      <main id="contenu" className={page === 'home' ? 'pb-14 md:pb-20' : 'mx-auto max-w-6xl px-5 py-14 md:py-20'}>
        {page === 'home'
          ? <HomeHero french={french} heading={heading} description={description} />
          : <h1 className="max-w-4xl text-4xl font-bold leading-tight md:text-6xl">{title}</h1>}
        {(page === 'home' || page === 'activities') && (
          <section aria-label={routes.activities.labels[languageIndex]} className={page === 'home' ? 'mx-auto mt-12 max-w-6xl px-5' : 'mt-12'}>
            {page === 'home' && <h2 className="mb-6 text-2xl font-bold">{routes.activities.labels[languageIndex]}</h2>}
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {activities.map(activity => (
                <li key={activity.name} className="flex flex-col rounded-2xl border border-white/15 bg-[#052734] p-6">
                  {page === 'home' ? <h3 className="text-xl font-bold">{activity.name}</h3> : <h2 className="text-xl font-bold">{activity.name}</h2>}
                  <p className="mb-5 mt-3 flex-1 leading-relaxed text-slate-200">{activity[locale]}</p>
                  {activity.url && activity.action
                    ? <a className="text-[#efd0a8] underline underline-offset-4" href={activity.url}>{activity.action[languageIndex]}</a>
                    : <p className="text-sm text-slate-300">{french ? 'En préparation' : 'In development'}</p>}
                </li>
              ))}
            </ul>
          </section>
        )}
        {page === 'about' && <div className="mt-6 max-w-2xl space-y-5 text-lg leading-relaxed text-slate-200">
          <p>{description}</p>
          <p>{french ? 'Christian Serge Azane a lancé CENIV à Marrakech en 2025. Son expérience d’étudiant à l’étranger lui a montré combien il pouvait être difficile de trouver des informations sur les stages, l’emploi et la création d’activité.' : 'Christian Serge Azane launched CENIV in Marrakech in 2025. As a student abroad, he experienced how difficult it could be to find information about internships, jobs and starting a business.'}</p>
          <Link className="inline-block text-[#efd0a8] underline" to={routes.activities[locale]}>{french ? 'Découvrir les activités' : 'Explore our activities'}</Link>
        </div>}
        {page === 'press' && <p className="mt-6 text-lg"><Link to="/press" lang="fr" className="text-[#efd0a8] underline">Press resources (French)</Link></p>}
        {page === 'contact' && <div className="mt-6 space-y-4 text-lg"><p>For questions, partnerships or press enquiries, email CENIV.</p><a className="text-[#efd0a8] underline" href={'mailto:' + email}>{email}</a><p><Link lang="fr" to="/contact" className="text-[#efd0a8] underline">Contact form (French)</Link></p></div>}
        {page === 'missing' && <Link className="mt-6 inline-block text-[#efd0a8] underline" to={routes.home[locale]}>{french ? 'Revenir à l’accueil' : 'Back to home'}</Link>}
      </main>
      <footer className="border-t border-white/15">
        <nav aria-label={french ? 'Pied de page' : 'Footer'} className="mx-auto flex max-w-6xl flex-wrap gap-5 px-5 py-7 text-sm text-slate-200">
          <Link to={routes.contact[locale]}>{routes.contact.labels[languageIndex]}</Link>
          <Link lang="fr" to="/mentions-legales">{french ? 'Mentions légales' : 'Legal notice (French)'}</Link>
          <Link lang="fr" to="/politique-editoriale">{french ? 'Politique éditoriale' : 'Editorial policy (French)'}</Link>
        </nav>
      </footer>
    </div>
  )
}
