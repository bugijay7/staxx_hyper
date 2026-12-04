import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './Pages/Home'
import About from './Pages/About'
import ChildrensPartyServices from './Pages/ChildrensPartyServices'
import PartyPackages from './Pages/PartyPackages'
import PartyThemes from './Pages/PartyThemes'
import EventEquipmentSupplies from './Pages/EventEquipmentSupplies'
import ProductCategories from './Pages/ProductCategories'
import IndividualProduct from './Pages/IndividualProduct'
import EventSetup from './Pages/EventSetup'
import Gallery from './Pages/Gallery'
import Testimonials from './Pages/Testimonials'
import Contact from './Pages/Contact'
import Faqs from './Pages/Faqs'
import Booking from './Pages/Booking'
import ProductEnquiry from './Pages/ProductEnquiry'
import Blog from './Pages/Blog'
import NotFound from './Pages/NotFound'

const pages = [
  { title: 'Home', path: '/' },
  { title: 'About Staxx-HyperKids', path: '/about-staxx-hyperkids' },
  { title: "Kids' Party Services", path: '/kids-party-services' },
  { title: 'Event Production Services', path: '/event-production-services' },
  { title: 'Event Themes', path: '/event-themes' },
  { title: 'Event Setup', path: '/event-setup' },
  { title: 'Event Equipment & Supplies', path: '/event-equipment-supplies' },
  { title: 'Equipment Categories', path: '/event-equipment-categories' },
  { title: 'Equipment Hire', path: '/event-equipment/sample-product' },
  { title: 'Event Gallery', path: '/event-gallery' },
  { title: 'Client Reviews', path: '/client-reviews' },
  { title: 'Contact Us', path: '/contact' },
  { title: 'Event FAQs', path: '/event-faqs' },
  { title: 'Request an Event Quote', path: '/request-event-quote' },
  { title: 'Equipment Hire Enquiry', path: '/equipment-hire-enquiry' },
  { title: 'Event Planning Guides', path: '/event-planning-guides' },
]

const pageComponents = {
  '/': Home,
  '/about-staxx-hyperkids': About,
  '/kids-party-services': ChildrensPartyServices,
  '/event-production-services': PartyPackages,
  '/event-themes': PartyThemes,
  '/event-setup': EventSetup,
  '/event-equipment-supplies': EventEquipmentSupplies,
  '/event-equipment-categories': ProductCategories,
  '/event-equipment/sample-product': IndividualProduct,
  '/event-gallery': Gallery,
  '/client-reviews': Testimonials,
  '/contact': Contact,
  '/event-faqs': Faqs,
  '/request-event-quote': Booking,
  '/equipment-hire-enquiry': ProductEnquiry,
  '/event-planning-guides': Blog,
}

const pageDescriptions = {
  '/': 'Event production, audiovisual services, styling, children’s parties, and equipment hire in Nairobi and across Kenya.',
  '/about-staxx-hyperkids': 'Meet Staxx-HyperKids, an event production and equipment hire team serving Nairobi and destinations across Kenya.',
  '/kids-party-services': 'Plan children’s parties in Kenya with themed setups, inflatables, entertainment, and coordinated event services.',
  '/event-production-services': 'Explore event planning, audiovisual production, décor, equipment rentals, and entertainment services in Kenya.',
  '/event-themes': 'Browse event themes and styling ideas for children’s parties, weddings, corporate events, and celebrations.',
  '/event-setup': 'Event setup services in Kenya, including staging, décor, audiovisual production, and venue coordination.',
  '/event-equipment-supplies': 'Browse professional event equipment and audiovisual supplies available for hire in Nairobi and Kenya.',
  '/event-equipment-categories': 'Explore Staxx-HyperKids equipment categories, including audio, screens, lighting, staging, tents, and event furniture.',
  '/event-gallery': 'View event production, party setups, décor, and equipment installations by Staxx-HyperKids.',
  '/client-reviews': 'Read client reviews of Staxx-HyperKids event production, equipment hire, and party services.',
  '/contact': 'Contact Staxx-HyperKids in Nairobi for event planning, equipment hire, and production enquiries.',
  '/event-faqs': 'Find answers about event bookings, payments, services, equipment, logistics, and customisation.',
  '/request-event-quote': 'Request an event booking or quote from Staxx-HyperKids for events in Nairobi and across Kenya.',
  '/equipment-hire-enquiry': 'Ask about availability and pricing for Staxx-HyperKids event equipment and production services.',
  '/event-planning-guides': 'Read event planning guides and ideas for production, weddings, children’s parties, and equipment hire in Kenya.',
  '/event-equipment/sample-product': 'View event equipment hire details and request availability and pricing from Staxx-HyperKids.',
}

const legacyRedirects = {
  '/about': '/about-staxx-hyperkids',
  '/childrens-party-services': '/kids-party-services',
  '/party-packages': '/event-production-services',
  '/party-themes': '/event-themes',
  '/products': '/event-equipment-categories',
  '/products/sample-product': '/event-equipment/sample-product',
  '/gallery': '/event-gallery',
  '/testimonials': '/client-reviews',
  '/faqs': '/event-faqs',
  '/booking': '/request-event-quote',
  '/product-enquiry': '/equipment-hire-enquiry',
  '/blog': '/event-planning-guides',
}

function getPage(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/'
  const page = pages.find((item) => item.path === path)
  if (page) return page
  if (path.startsWith('/event-equipment/')) {
    return { title: 'Individual Product Page', path }
  }
  return null
}

function App() {
  const [pathname, setPathname] = useState(window.location.pathname)
  const [selectedCategory, setSelectedCategory] = useState(null)
  const currentPage = getPage(pathname)

  // Dynamically resolve individual products and render a not-found page for unknown routes.
  const PageComponent =
    pageComponents[currentPage?.path] ||
    (currentPage?.path.startsWith('/event-equipment/') ? IndividualProduct : NotFound)

  useEffect(() => {
    const handlePopState = () => {
      const normalizedPath = window.location.pathname.replace(/\/+$/, '') || '/'
      const redirectPath = legacyRedirects[normalizedPath]
      if (redirectPath) {
        window.history.replaceState({}, '', `${redirectPath}${window.location.search}${window.location.hash}`)
        setPathname(redirectPath)
        return
      }
      setPathname(window.location.pathname)
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  useEffect(() => {
    const normalizedPath = window.location.pathname.replace(/\/+$/, '') || '/'
    const redirectPath = legacyRedirects[normalizedPath]
    if (redirectPath) {
      window.history.replaceState({}, '', `${redirectPath}${window.location.search}${window.location.hash}`)
      setPathname(redirectPath)
    }
  }, [])

  useEffect(() => {
    const pageTitle = currentPage?.title || 'Page Not Found'
    document.title = `${pageTitle} | Staxx-HyperKids`

    const description =
      pageDescriptions[currentPage?.path] ||
      (currentPage?.path.startsWith('/event-equipment/')
        ? 'View product details and enquire about event equipment available for hire from Staxx-HyperKids.'
        : 'The page you requested could not be found. Browse Staxx-HyperKids event services and equipment.')
    let descriptionTag = document.querySelector('meta[name="description"]')
    if (!descriptionTag) {
      descriptionTag = document.createElement('meta')
      descriptionTag.name = 'description'
      document.head.appendChild(descriptionTag)
    }
    descriptionTag.content = description

    let canonicalTag = document.querySelector('link[rel="canonical"]')
    if (!canonicalTag) {
      canonicalTag = document.createElement('link')
      canonicalTag.rel = 'canonical'
      document.head.appendChild(canonicalTag)
    }
    canonicalTag.href = `${window.location.origin}${currentPage?.path || '/'}`
  }, [currentPage?.path, currentPage?.title])

  function handleNavigation(path, data) {
    window.history.pushState({}, '', path)
    setPathname(path)
    setSelectedCategory(data?.selectedCategory ?? null)
    window.scrollTo(0, 0)
  }

  return (
    <div className="min-h-screen bg-bg-main text-text-primary font-sans antialiased selection:bg-accent-primary selection:text-white flex flex-col">
      <Navbar currentPage={currentPage} onNavigate={handleNavigation} />
      <main className="flex-1 w-full flex flex-col">
        <PageComponent
          onNavigate={handleNavigation}
          selectedCategory={selectedCategory}
        />
      </main>
      <Footer onNavigate={handleNavigation} />
    </div>
  )
}

export default App