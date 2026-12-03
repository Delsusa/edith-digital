import { createBrowserRouter } from "react-router-dom"
import { lazy } from "react"

// Lazy load page components for code splitting
const Home = lazy(() =>
  import("../features/hero/Home").then((m) => ({ default: m.Home })),
)
const About = lazy(() =>
  import("../features/about/AboutPage").then((m) => ({ default: m.AboutPage })),
)
const Services = lazy(() =>
  import("../features/services/ServicesPage").then((m) => ({
    default: m.ServicesPage,
  })),
)
const Gallery = lazy(() =>
  import("../features/gallery/GalleryPage").then((m) => ({
    default: m.GalleryPage,
  })),
)
const Videos = lazy(() =>
  import("../features/videos/VideosPage").then((m) => ({
    default: m.VideosPage,
  })),
)
const Contact = lazy(() =>
  import("../features/contact/ContactPage").then((m) => ({
    default: m.ContactPage,
  })),
)
const LegalMentions = lazy(() =>
  import("../features/legal/LegalMentionsPage").then((m) => ({
    default: m.LegalMentionsPage,
  })),
)
const LegalPrivacy = lazy(() =>
  import("../features/legal/LegalPrivacyPage").then((m) => ({
    default: m.LegalPrivacyPage,
  })),
)
const LegalCookies = lazy(() =>
  import("../features/legal/LegalCookiesPage").then((m) => ({
    default: m.LegalCookiesPage,
  })),
)
const NotFound = lazy(() =>
  import("../features/NotFound").then((m) => ({ default: m.NotFound })),
)

import Layout from "./layout"

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "a-propos", Component: About },
      { path: "services", Component: Services },
      { path: "realisations", Component: Gallery },
      { path: "videos", Component: Videos },
      { path: "contact", Component: Contact },
      { path: "mentions-legales", Component: LegalMentions },
      { path: "politique-confidentialite", Component: LegalPrivacy },
      { path: "cookies", Component: LegalCookies },
      { path: "*", Component: NotFound },
    ],
  },
])
