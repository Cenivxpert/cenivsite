import './index.css'
import { Navigate, Route, Routes } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import Vitrine from './pages/Vitrine'
import PressKit from './pages/PressKit'
import PhotosGallery from './pages/PhotosGallery'
import Contact from './pages/Contact'
import MentionsLegales from './pages/MentionsLegales'
import ContactPro from './pages/ContactPro'
import PolitiqueEditoriale from './pages/PolitiqueEditoriale'

const legacySections = [
  '/branch', '/about', '/contact', '/branch', '/press', '/about',
  '/about', '/branch', '/press', '/politique-editoriale', '/photos-gallery',
  '/branch', '/mentions-legales', '/press', '/about', '/press', '/contact', '/contact',
]

export default function App() {
  return (
    <HelmetProvider>
      <Routes>
        <Route path="/" element={<Vitrine locale="fr" page="home" />} />
        <Route path="/branch" element={<Vitrine locale="fr" page="activities" />} />
        <Route path="/about" element={<Vitrine locale="fr" page="about" />} />
        <Route path="/press" element={<PressKit />} />
        <Route path="/photos-gallery" element={<PhotosGallery />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/mentions-legales" element={<MentionsLegales />} />
        <Route path="/contact-pro" element={<ContactPro />} />
        <Route path="/politique-editoriale" element={<PolitiqueEditoriale />} />
        <Route path="/en" element={<Vitrine locale="en" page="home" />} />
        <Route path="/en/activities" element={<Vitrine locale="en" page="activities" />} />
        <Route path="/en/about" element={<Vitrine locale="en" page="about" />} />
        <Route path="/en/press" element={<Vitrine locale="en" page="press" />} />
        <Route path="/en/contact" element={<Vitrine locale="en" page="contact" />} />
        <Route path="/en/*" element={<Vitrine locale="en" page="missing" />} />
        <Route path="/social-links-large" element={<Navigate replace to="/branch" />} />
        {legacySections.map((destination, index) => (
          <Route key={index} path={`/section${index + 1}`} element={<Navigate replace to={destination} />} />
        ))}
        <Route path="*" element={<Vitrine locale="fr" page="missing" />} />
      </Routes>
    </HelmetProvider>
  )
}
