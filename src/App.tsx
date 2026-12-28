import './index.css'
import seoPages from './seo-pages.json'
import { useEffect, useLayoutEffect, useRef } from 'react'
import { Routes, Route, useLocation, useNavigationType } from 'react-router-dom'
import { Helmet, HelmetProvider } from 'react-helmet-async'
import { useSiteLanguage } from './hooks/useSiteLanguage'
import Home from './pages/Home'
import About from './pages/About'
import PressKit from './pages/PressKit'
import Branch from './pages/Branch'
import PhotosGallery from './pages/PhotosGallery'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'
import MentionsLegales from './pages/MentionsLegales'
import ContactPro from './pages/ContactPro'
import PolitiqueEditoriale from './pages/PolitiqueEditoriale'

import MainLayout from './layouts/MainLayout'

import Section1 from './components/section_head/Section1'
import Section2 from './components/section_head/Section2'
import Section3 from './components/section_head/Section3'
import Section4 from './components/section_head/Section4'
import Section5 from './components/section_head/Section5'
import Section6 from './components/section_head/Section6'
import Section7 from './components/section_head/Section7'
import Section8 from './components/section_head/Section8'
import Section9 from './components/section_head/Section9'
import Section10 from './components/section_head/Section10'
import Section11 from './components/section_head/Section11'
import Section12 from './components/section_head/Section12'
import Section13 from './components/section_head/Section13'
import Section14 from './components/section_head/Section14'
import Section15 from './components/section_head/Section15'
import Section16 from './components/section_head/Section16'
import Section17 from './components/section_head/Section17'
import Section18 from './components/section_head/Section18'

import SocialLinksLarge from './components/SocialLinksLarge'

const seoLocales = ['fr', 'en', 'ar'] as const
const ogLocales = { fr: 'fr_FR', en: 'en_GB', ar: 'ar_MA' }

function usePageScroll() {
  const { key, pathname, hash, state } = useLocation()
  const navigation = useNavigationType()
  const homePosition = useRef<number | undefined>(undefined)
  const positions = useRef(new Map<string, number>())
  const previous = useRef<{ pathname: string; hash: string } | null>(null)

  useLayoutEffect(() => {
    const browserRestoration = window.history.scrollRestoration
    window.history.scrollRestoration = 'manual'
    return () => { window.history.scrollRestoration = browserRestoration }
  }, [])

  useLayoutEffect(() => {
    const last = previous.current
    previous.current = { pathname, hash }
    const saved = positions.current.get(key)

    if (navigation === 'POP' && saved !== undefined) {
      window.scrollTo({ top: saved, behavior: 'instant' })
    } else if (pathname === '/' && state?.restoreHomeScroll && homePosition.current !== undefined) {
      window.scrollTo({ top: homePosition.current, behavior: 'instant' })
    } else if (!last || last.pathname !== pathname || last.hash !== hash) {
      const target = hash && document.getElementById(hash.slice(1))
      if (target) target.scrollIntoView({ behavior: 'instant' })
      else if (last) window.scrollTo({ top: 0, behavior: 'instant' })
    }

    const remember = () => {
      positions.current.set(key, window.scrollY)
      if (pathname === '/') homePosition.current = window.scrollY
    }
    remember()
    window.addEventListener('scroll', remember, { passive: true })
    return () => window.removeEventListener('scroll', remember)
  }, [key, pathname, hash, navigation, state])
}

function useDesktopScrollbar() {
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px) and (hover: hover) and (pointer: fine) and (forced-colors: none)')
    const root = document.documentElement
    let timeout: number | undefined

    const hide = () => {
      window.clearTimeout(timeout)
      root.classList.remove('is-page-scrollbar-visible')
    }

    const showOnScroll = () => {
      if (!desktop.matches) return
      window.clearTimeout(timeout)
      root.classList.add('is-page-scrollbar-visible')
      timeout = window.setTimeout(hide, 850)
    }

    window.addEventListener('scroll', showOnScroll, { passive: true })
    desktop.addEventListener('change', hide)
    return () => {
      window.removeEventListener('scroll', showOnScroll)
      desktop.removeEventListener('change', hide)
      hide()
    }
  }, [])
}

function useAlignedPageGrid(pathname: string, locale: string) {
  useLayoutEffect(() => {
    const page = document.getElementById('ceniv-page')
    if (!page) return

    const layers = Array.from(page.querySelectorAll<HTMLElement>('.ceniv-stage-grid:not([class*="--ceniv-grid-step"]), .ceniv-page-grid'))
    const align = () => {
      const origin = page.getBoundingClientRect()
      const offsets = layers.map(layer => layer.getBoundingClientRect())
      page.style.setProperty('--ceniv-grid-size', `${origin.width}px ${origin.height}px`)
      layers.forEach((layer, index) => {
        const bounds = offsets[index]
        layer.style.setProperty('--ceniv-grid-origin', `${origin.left - bounds.left}px ${origin.top - bounds.top}px`)
      })
    }

    align()
    const observer = new ResizeObserver(align)
    observer.observe(page)
    page.querySelectorAll('main, section, footer, header').forEach(element => observer.observe(element))
    window.addEventListener('resize', align)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', align)
    }
  }, [pathname, locale])
}

function useSiteLinks() {
  useLayoutEffect(() => {
    const page = document.getElementById('ceniv-page')
    if (!page) return

    const internalHosts = new Set([window.location.host, 'cenivxpert.com', 'www.cenivxpert.com', 'ceniv.vercel.app'])
    const sync = () => {
      page.querySelectorAll<HTMLAnchorElement>('a[href]').forEach(link => {
        const href = link.getAttribute('href') ?? ''
        const url = URL.canParse(href, window.location.href) ? new URL(href, window.location.href) : null
        const external = url !== null && (url.protocol === 'https:' || url.protocol === 'http:') &&
          !internalHosts.has(url.host)
        if (external) {
          link.target = '_blank'
          link.relList.add('noopener', 'noreferrer')
        } else if (link.hasAttribute('data-ceniv-external-link')) {
          link.removeAttribute('target')
          link.relList.remove('noopener', 'noreferrer')
        }
        link.toggleAttribute('data-ceniv-external-link', external)
        const label = link.textContent?.trim() ?? ''
        const isButton = link.matches('.btn, [role="button"], .rounded-full, .rounded-pill')
        link.toggleAttribute('data-ceniv-text-link',
          /\p{L}/u.test(label) && !isButton && !link.closest('nav, [role="navigation"]'))
      })
    }

    sync()
    const observer = new MutationObserver(sync)
    observer.observe(page, { childList: true, subtree: true, attributes: true, characterData: true, attributeFilter: ['href', 'class'] })
    return () => observer.disconnect()
  }, [])
}

export default function App() {
  useDesktopScrollbar()
  useSiteLinks()
  usePageScroll()
  const { pathname, search } = useLocation()
  const { locale } = useSiteLanguage()
  useAlignedPageGrid(pathname, locale)
  const path = pathname.replace(/\/$/, '') || '/'
  const pageSeo = seoPages[path as keyof typeof seoPages]
  const seoUrl = `https://cenivxpert.com${path}`
  const requested = new URLSearchParams(search).get('lang')
  const seoLocale = seoLocales.find(language => language === requested) ?? 'fr'
  const metadata = pageSeo?.[seoLocale]
  return (
    <HelmetProvider>
      <Helmet htmlAttributes={{ lang: locale, dir: locale === "ar" ? "rtl" : "ltr" }}>
        {metadata && <link rel="canonical" href={`${seoUrl}?lang=${seoLocale}`} />}
        {metadata && seoLocales.map(language => <link key={language} rel="alternate" hrefLang={language} href={`${seoUrl}?lang=${language}`} />)}
        {metadata && <link rel="alternate" hrefLang="x-default" href={seoUrl} />}
        {metadata && <meta property="og:url" content={`${seoUrl}?lang=${seoLocale}`} />}
        {metadata && <meta property="og:title" content={metadata.title} />}
        {metadata && <meta property="og:description" content={metadata.description} />}
        {metadata && <meta property="og:locale" content={ogLocales[seoLocale]} />}
        {metadata && <meta property="og:type" content="website" />}
        {metadata && <meta property="og:site_name" content="CENIV" />}
        {metadata && <meta property="og:image" content="https://cenivxpert.com/assets/share/ceniv-plus-qu-un-media.jpg" />}
        {metadata && <meta property="og:image:type" content="image/jpeg" />}
        {metadata && <meta property="og:image:width" content="1200" />}
        {metadata && <meta property="og:image:height" content="1200" />}
        {metadata && <meta name="twitter:card" content="summary_large_image" />}
        {!metadata && <meta name="robots" content="noindex,follow" />}
      </Helmet>
      <div id="ceniv-page" className="min-h-screen bg-gradient-to-br from-[#001822] via-[#002a3a] to-[#001822] text-gray-100">
        <style>{`
          html[lang="ar"] body, html[lang="ar"] .font-serif { font-family: Tahoma, Arial, sans-serif; }
          html[dir="rtl"] input[type="email"], html[dir="rtl"] input[type="tel"] { direction: ltr; text-align: start; }
          a[data-ceniv-text-link] {
            text-decoration: underline;
            text-decoration-color: currentColor;
            text-decoration-thickness: 1px;
            text-underline-offset: .22em;
          }
        `}</style>
        <Routes>
        {/* Pages indépendantes (sans Header/Footer) */}
        <Route path="/about" element={<About />} />
        <Route path="/press" element={<PressKit />} />
        <Route path="/photos-gallery" element={<PhotosGallery />} />
        <Route path="/branch" element={<Branch />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/mentions-legales" element={<MentionsLegales />} />
        <Route path="/contact-pro" element={<ContactPro />} />
        <Route path="/politique-editoriale" element={<PolitiqueEditoriale />} />

        {/* Pages avec Header/Footer via MainLayout */}
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="social-links-large" element={<SocialLinksLarge />} />

          {/* Sections */}
          <Route path="section1" element={<Section1 />} />
          <Route path="section2" element={<Section2 />} />
          <Route path="section3" element={<Section3 />} />
          <Route path="section4" element={<Section4 />} />
          <Route path="section5" element={<Section5 />} />
          <Route path="section6" element={<Section6 />} />
          <Route path="section7" element={<Section7 />} />
          <Route path="section8" element={<Section8 />} />
          <Route path="section9" element={<Section9 />} />
          <Route path="section10" element={<Section10 />} />
          <Route path="section11" element={<Section11 />} />
          <Route path="section12" element={<Section12 />} />
          <Route path="section13" element={<Section13 />} />
          <Route path="section14" element={<Section14 />} />
          <Route path="section15" element={<Section15 />} />
          <Route path="section16" element={<Section16 />} />
          <Route path="section17" element={<Section17 />} />
          <Route path="section18" element={<Section18 />} />

        </Route>
        <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </HelmetProvider>
  )
}
