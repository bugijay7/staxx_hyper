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
  { title: 'About Us', path: '/about' },
  { title: "Children's Party Services", path: '/childrens-party-services' },
  { title: 'Party Packages', path: '/party-packages' },
  { title: 'Party Themes', path: '/party-themes' },
  { title: 'Event Setup', path: '/event-setup' },
  { title: 'Event Equipment & Supplies', path: '/event-equipment-supplies' },
  { title: 'Product Categories', path: '/products' },
  { title: 'Individual Product Pages', path: '/products/sample-product' },
  { title: 'Gallery / Portfolio', path: '/gallery' },
  { title: 'Testimonials / Reviews', path: '/testimonials' },
  { title: 'Contact Us', path: '/contact' },
  { title: 'Frequently Asked Questions (FAQs)', path: '/faqs' },
  { title: 'Party Booking / Enquiry Form', path: '/booking' },
  { title: 'Product Enquiry Form', path: '/product-enquiry' },
  { title: 'Blog / Party Ideas', path: '/blog' },
]

const pageComponents = {
  '/': Home,
  '/about': About,
  '/childrens-party-services': ChildrensPartyServices,
  '/party-packages': PartyPackages,
  '/party-themes': PartyThemes,
  '/event-setup': EventSetup,
  '/event-equipment-supplies': EventEquipmentSupplies,
  '/products': ProductCategories,
  '/products/sample-product': IndividualProduct,
  '/gallery': Gallery,
  '/testimonials': Testimonials,
  '/contact': Contact,
  '/faqs': Faqs,
  '/booking': Booking,
  '/product-enquiry': ProductEnquiry,
  '/blog': Blog,
}

const pageDescriptions = {
  '/': 'Event production, audiovisual services, styling, children’s parties, and equipment hire in Nairobi and across Kenya.',
  '/about': 'Meet Staxx-HyperKids, an event production and equipment hire team serving Nairobi and destinations across Kenya.',
  '/childrens-party-services': 'Plan children’s parties in Kenya with themed setups, inflatables, entertainment, and coordinated event services.',
  '/party-packages': 'Explore event planning, audiovisual production, décor, equipment rentals, and entertainment services in Kenya.',
  '/party-themes': 'Browse event themes and styling ideas for children’s parties, weddings, corporate events, and celebrations.',
  '/event-setup': 'Event setup services in Kenya, including staging, décor, audiovisual production, and venue coordination.',
  '/event-equipment-supplies': 'Browse professional event equipment and audiovisual supplies available for hire in Nairobi and Kenya.',
  '/products': 'Explore Staxx-HyperKids equipment categories, including audio, screens, lighting, staging, tents, and event furniture.',
  '/gallery': 'View event production, party setups, décor, and equipment installations by Staxx-HyperKids.',
  '/testimonials': 'Read client reviews of Staxx-HyperKids event production, equipment hire, and party services.',
  '/contact': 'Contact Staxx-HyperKids in Nairobi for event planning, equipment hire, and production enquiries.',
  '/faqs': 'Find answers about event bookings, payments, services, equipment, logistics, and customisation.',
  '/booking': 'Request an event booking or quote from Staxx-HyperKids for events in Nairobi and across Kenya.',
  '/product-enquiry': 'Ask about availability and pricing for Staxx-HyperKids event equipment and production services.',
  '/blog': 'Read event planning guides and ideas for production, weddings, children’s parties, and equipment hire in Kenya.',
}

function getPage(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/'
  const page = pages.find((item) => item.path === path)
  if (page) return page
  if (path.startsWith('/products/')) {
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
    (currentPage?.path.startsWith('/products/') ? IndividualProduct : NotFound)

  useEffect(() => {
    const handlePopState = () => setPathname(window.location.pathname)
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  useEffect(() => {
    const pageTitle = currentPage?.title || 'Page Not Found'
    document.title = `${pageTitle} | Staxx-HyperKids`

    const description =
      pageDescriptions[currentPage?.path] ||
      (currentPage?.path.startsWith('/products/')
        ? 'View product details and enquire about event equipment available for hire from Staxx-HyperKids.'
        : 'The page you requested could not be found. Browse Staxx-HyperKids event services and equipment.')
    let descriptionTag = document.querySelector('meta[name="description"]')
    if (!descriptionTag) {
      descriptionTag = document.createElement('meta')
      descriptionTag.name = 'description'
      document.head.appendChild(descriptionTag)
    }
    descriptionTag.content = description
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