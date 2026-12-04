import { useState, useEffect } from 'react'
// Brand logo image — change the file path here if you swap out the logo graphic
import logo from '../assets/logo.png'

// Main menu structure: top-level links and their sub-links.
// Add, remove, or rename items or URL paths ("path") here to update the menu links.
const primaryNavPages = [
  { title: 'Home', path: '/', children: [] },
  {
    title: 'Event Services',
    path: '/kids-party-services',
    children: [
      { title: 'Event Production Services', path: '/event-production-services' },
      { title: 'Event Themes', path: '/event-themes' },
      { title: 'Event Gallery', path: '/event-gallery' },
      { title: 'Event Setup', path: '/event-setup' },
      { title: "Kids' Party Services", path: '/kids-party-services' },
    ],
  },
  {
    title: 'Equipment & Supplies',
    path: '/event-equipment-supplies',
    children: [
      { title: 'All Equipment & Supplies', path: '/event-equipment-supplies' },
      { title: 'Equipment Categories', path: '/event-equipment-categories' },
      { title: 'Equipment Hire Enquiry', path: '/equipment-hire-enquiry' },
    ],
  },
  {
    title: 'About & Resources',
    path: '/about-staxx-hyperkids',
    children: [
      { title: 'About Staxx-HyperKids', path: '/about-staxx-hyperkids' },
      { title: 'Client Reviews', path: '/client-reviews' },
      { title: 'Event Planning Guides', path: '/event-planning-guides' },
      { title: 'Event FAQs', path: '/event-faqs' },
      { title: 'Contact Us', path: '/contact' },
    ],
  },
]

export default function Navbar({ currentPage, onNavigate }) {
  // Tracks whether the full-screen menu drawer is open or closed
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  // Tracks which main menu section is currently hovered (desktop) or tapped (mobile)
  const [activeCategory, setActiveCategory] = useState(null)

  useEffect(() => {
    // Locks page scrolling while the full-screen menu is open
    document.body.style.overflow = isDrawerOpen ? 'hidden' : ''

    // Closes the menu when the user presses the Escape key
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isDrawerOpen) {
        setIsDrawerOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isDrawerOpen])

  // Handles switching pages smoothly, closing the menu, and scrolling back to the top
  function handleNavigation(event, path, data) {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return
    }
    event.preventDefault()
    setIsDrawerOpen(false)
    setActiveCategory(null)
    if (onNavigate) onNavigate(path, data)
  }

  return (
    <>
      {/* Extra font & condensed uppercase styling for big display headings */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Anton&display=swap');
        .font-display-condensed {
          font-family: 'Anton', Impact, 'Arial Narrow', sans-serif;
          letter-spacing: 0.01em;
          text-transform: uppercase;
        }
      `}</style>

      {/* TOP BAR: Completely transparent with backdrop blur at all times */}
      <header className="fixed top-0 left-0 z-40 flex w-full items-center justify-between bg-transparent px-6 py-4 font-sans text-white  md:px-10 md:py-5">
        {/* Top-left logo link */}
        <a
          href="/"
          className="flex items-center gap-3.5 text-inherit no-underline"
          onClick={(e) => handleNavigation(e, '/')}
        >
          {/* Change "h-9" / "md:h-9" to make the top logo bigger or smaller */}
          <img
            src={logo}
            alt="Staxx Hyper Events"
            className="h-9 w-auto object-contain md:h-9"
          />
          <div className="flex flex-col"></div>
        </a>

        {/* Top-right hamburger menu button */}
        <div className="flex items-center gap-4 md:gap-6">
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={isDrawerOpen}
            aria-controls="staxx-nav-drawer"
            onClick={() => setIsDrawerOpen(true)}
            className="flex cursor-pointer flex-col items-center justify-center gap-1.5 border border-white/20 bg-transparent px-3.5 py-2.5 text-white transition-colors duration-200 hover:border-[#F5D033] hover:text-[#F5D033]"
          >
            {/* The three horizontal lines of the menu icon — adjust "w-5" or "h-0.5" to change line width/thickness */}
            <span className="block h-0.5 w-5 bg-current" />
            <span className="block h-0.5 w-5 bg-current" />
            <span className="block h-0.5 w-5 bg-current" />
          </button>
        </div>
      </header>

      {/* FULL-SCREEN MENU OVERLAY: Slides down when the menu button is clicked */}
      <aside
        id="staxx-nav-drawer"
        aria-hidden={!isDrawerOpen}
        className={`fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-[#0F2A2A] px-6 py-4 pb-12 font-sans text-white transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:px-10 md:py-5 md:pb-12 ${
          isDrawerOpen
            ? 'pointer-events-auto translate-y-0'
            : 'pointer-events-none -translate-y-full'
        }`}
      >
        {/* DRAWER HEADER: Logo on left, "Close" button on right */}
        <div className="flex items-center justify-between border-b border-white/15 pb-4 md:pb-5">
          <a
            href="/"
            className="flex items-center gap-3.5 text-inherit no-underline"
            onClick={(e) => handleNavigation(e, '/')}
          >
            <img
              src={logo}
              alt="Staxx Hyper Events"
              className="h-8 w-auto object-contain md:h-9"
            />
            <div className="flex flex-col"></div>
          </a>

          <button
            type="button"
            aria-label="Close navigation"
            onClick={() => setIsDrawerOpen(false)}
            className="cursor-pointer border border-white/20 bg-transparent px-4 py-2 text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors duration-200 hover:border-[#F5D033] hover:bg-[#F5D033] hover:text-[#0D0A0E]"
          >
            Close &times;
          </button>
        </div>

        {/* DRAWER BODY: 3 columns on desktop, stacked on mobile */}
        <div className="grid flex-1 grid-cols-1 items-end gap-10 pt-8 md:grid-cols-[1.4fr_1fr_0.95fr] md:gap-10 md:pt-12">
          {/* COLUMN 1: Large main category links */}
          <nav aria-label="Main navigation">
            <ul className="group m-0 list-none p-0">
              {primaryNavPages.map((page) => {
                const isActive = currentPage?.path === page.path
                const hasChildren = page.children && page.children.length > 0
                const isExpanded = activeCategory === page.title

                return (
                  <li
                    key={page.path}
                    className="mb-3.5"
                    onMouseEnter={() =>
                      hasChildren && setActiveCategory(page.title)
                    }
                  >
                    <a
                      href={page.path}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={(e) => {
                        if (hasChildren) {
                          e.preventDefault()
                          setActiveCategory(isExpanded ? null : page.title)
                        } else {
                          handleNavigation(e, page.path)
                        }
                      }}
                      className={`font-display-condensed inline-flex items-baseline gap-3 text-4xl leading-[1.05] font-normal text-white no-underline transition-all duration-200 group-hover:opacity-35 hover:!opacity-100 hover:text-[#F5D033] md:text-[clamp(2.25rem,4vw,3.65rem)] ${
                        isExpanded ? '!opacity-100 text-[#F5D033]' : ''
                      }`}
                    >
                      <span>{page.title}</span>
                      {hasChildren && (
                        <span className="inline-flex h-7 w-7 items-center justify-center border border-white/20 bg-[#141016] text-sm font-bold text-[#F5D033]">
                          {isExpanded ? '−' : '+'}
                        </span>
                      )}
                    </a>

                    {/* MOBILE SUB-LINKS */}
                    {hasChildren && isExpanded && (
                      <ul className="mt-3 flex flex-col gap-2.5 border border-white/10 bg-[#141016] p-4 md:hidden">
                        {page.children.map((child) => (
                          <li key={child.path}>
                            <a
                              href={child.path}
                              aria-current={
                                currentPage?.path === child.path
                                  ? 'page'
                                  : undefined
                              }
                              onClick={(e) => handleNavigation(e, child.path)}
                              className="inline-flex items-center gap-2 text-sm font-medium text-[#C7C3C9] no-underline transition-colors hover:text-[#F5D033]"
                            >
                              <span>{child.title}</span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                )
              })}
            </ul>
          </nav>

          {/* COLUMN 2 (DESKTOP): Sub-links */}
          <div className="hidden min-h-[240px] flex-col justify-end border border-white/10 bg-[#141016] p-8 md:flex">
            {activeCategory ? (
              <div>
                <span className="mb-5 inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.16em] text-[#F5D033] uppercase">
                  <span>&#10022;</span> {activeCategory}
                </span>
                <ul className="m-0 flex list-none flex-col gap-3 p-0">
                  {primaryNavPages
                    .find((p) => p.title === activeCategory)
                    ?.children.map((child) => {
                      const childActive = currentPage?.path === child.path
                      return (
                        <li key={child.path}>
                          <a
                            href={child.path}
                            aria-current={childActive ? 'page' : undefined}
                            onClick={(e) => handleNavigation(e, child.path)}
                            className={`inline-block text-base font-medium text-white no-underline transition-all duration-200 hover:translate-x-1.5 hover:text-[#F5D033] ${
                              childActive ? 'translate-x-1.5 text-[#F5D033]' : ''
                            }`}
                          >
                            {child.title} &rarr;
                          </a>
                        </li>
                      )
                    })}
                </ul>
              </div>
            ) : (
              <div className="space-y-2 text-xs text-[#9E9A9F]">
                <span className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.16em] text-[#F5D033] uppercase">
                  <span>&#10022;</span> Explore Sections
                </span>
                <p className="leading-relaxed text-[#C7C3C9]">
                  Hover or select a category on the left to browse event
                  services, equipment hire, and resources.
                </p>
              </div>
            )}
          </div>

          {/* COLUMN 3: Contact details and booking button */}
          <div className="flex flex-col gap-6 border border-white/15 bg-[#141016] p-7 text-sm md:p-8">
            <span className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.16em] text-[#F5D033] uppercase">
              <span>&#10022;</span> Nairobi &amp; Environs Dispatch
            </span>

            <div className="flex flex-col gap-2 text-xs">
              <a
                href="mailto:staxxsounds@proton.me"
                className="text-[#C7C3C9] no-underline transition-colors duration-200 hover:text-[#F5D033]"
              >
                staxxsounds@proton.me
              </a>
              <a
                href="mailto:hyperkidsevents@gmail.com"
                className="text-[#C7C3C9] no-underline transition-colors duration-200 hover:text-[#F5D033]"
              >
                hyperkidsevents@gmail.com
              </a>
              <a
                href="tel:+254780979777"
                className="font-medium text-white no-underline transition-colors duration-200 hover:text-[#F5D033]"
              >
                +254 (0) 780 979 777 -Staxx Deck
              </a>
              <a
                href="tel:+254722548012"
                className="font-medium text-white no-underline transition-colors duration-200 hover:text-[#F5D033]"
              >
                +254 (0) 722 548 012 - Hyper Kids
              </a>
            </div>

            <a
              href="/request-event-quote"
              onClick={(e) => handleNavigation(e, '/request-event-quote')}
              className="group inline-flex items-center justify-between gap-3 bg-white py-2.5 pr-2.5 pl-6 text-xs font-bold tracking-[0.14em] text-[#0D0A0E] uppercase no-underline transition-transform duration-200 hover:scale-[1.02] hover:bg-[#F5D033]"
            >
              <span>Book an Event →</span>
              <span className="flex h-7 w-7 items-center justify-center bg-[#0F2A2A] text-xs text-white transition-transform duration-200 group-hover:translate-x-0.5">
                &rarr;
              </span>
            </a>
          </div>
        </div>
      </aside>
    </>
  )
}