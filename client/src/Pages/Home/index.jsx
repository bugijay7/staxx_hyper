import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { InfiniteSlider } from '../../components/core/infinite-slider';
import Hero from '../../components/Hero';
import pastelImg from '../../assets/footer.jpg';
import confettiImg from '../../assets/confetti.jpg';
import castlesImg from '../../assets/castles.jpg';
import cakeTableImg from '../../assets/latestevent5.jpeg';
import ballonGarlandImg from '../../assets/ballongarland.jpg';
import concessionsImg from '../../assets/soundsystem.jpg';
import backdropsImg from '../../assets/backdrops.jpg';
import canopiesImg from '../../assets/canopies.jpeg';
import avImg from '../../assets/audiovisual.jpeg';
import brandImg from "../../assets/brandActivation.jpg";
import weddingImg from "../../assets/weddings.jpg"



import slide1 from '../../assets/footer.jpg';
import slide2 from '../../assets/backdrops.jpg';
import slide3 from '../../assets/corporate.jpg';
import slide4 from '../../assets/soundsystem.jpg';
import slide5 from '../../assets/tentsetup.jpg';
import slide6 from '../../assets/exhibition.jpg';  
import slide7 from '../../assets/facepainting.jpg';
import slide8 from '../../assets/canopies.jpg';
import slide9 from '../../assets/pinhattas1.jpeg';
import slide10 from '../../assets/concerts.jpg';
import latestEvent1 from '../../assets/latestevent1.jpeg';
import latestEvent2 from '../../assets/latestevent2.jpeg';
import latestEvent3 from '../../assets/latestevent3.jpeg';
import latestEvent4 from '../../assets/latestevent4.jpeg';
import latestEvent5 from '../../assets/latestevent5.jpeg';

export default function Home({ onNavigate }) {
  const [activeTab, setActiveTab] = useState('all');

  const handleLinkClick = (e, path) => {
    if (e.metaKey || e.ctrlKey || e.button === 1) return;
    if (onNavigate) {
      e.preventDefault();
      onNavigate(path);
    }
  };

  const galleryImages = [
    {
      url: latestEvent4,
      title: 'Corporate Gala & Stage Production',
      category: 'corporate',
      tag: 'AV & Lighting',
    },
    {
      url: brandImg,
      title: 'Brand Activation & Product Launch',
      category: 'corporate',
      tag: 'Experiential',
    },
    {
      url: canopiesImg,
      title: 'Commercial Tents & Clear-Span Marquees',
      category: 'equipment',
      tag: 'Equipment Rental',
    },
    {
      url: weddingImg,
      title: 'Weddings & Private Celebrations',
      category: 'celebrations',
      tag: 'Styling & Decor',
    },
    {
      url: ballonGarlandImg,
      title: 'Bespoke Floral & Balloon Installations',
      category: 'celebrations',
      tag: 'Spatial Decor',
    },
    {
      url: concessionsImg,
      title: 'Concerts & Live Entertainment Rigging',
      category: 'equipment',
      tag: 'Sound & Staging',
    },
  ];

  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const touchStartX = useRef(0);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
    setIsDragging(true);
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    const currentX = e.touches[0].clientX;
    setDragOffset(currentX - touchStartX.current);
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
    const swipeThreshold = 60;

    if (dragOffset < -swipeThreshold) {
      // Swiped Left -> Next Card (loops back to 0 at the end)
      setActiveCardIndex((prev) => (prev + 1) % equipmentCategories.length);
    } else if (dragOffset > swipeThreshold) {
      // Swiped Right -> Previous Card
      setActiveCardIndex((prev) =>
        prev === 0 ? equipmentCategories.length - 1 : prev - 1
      );
    }

    setDragOffset(0);
  };

  const SLIDER_IMAGES = [
  { src: slide1, alt: 'Stage and line-array sound production in Nairobi' },
  { src: slide2, alt: 'Wedding and bespoke floral installation' },
  { src: slide3, alt: 'Children party bouncy castles and styling' },
  { src: slide4, alt: 'LED screen and corporate launch lighting' },
  { src: slide5, alt: 'Clear-span marquee tent and event seating' },
  { src: slide6, alt: 'Outdoor festival rigging and AV setup' },
  { src: slide7, alt: 'Exhibition booth and trade show display setup' },
  { src: slide8, alt: 'Corporate gala and stage production with lighting' },
  { src: slide9, alt: 'Product launch and experiential marketing setup' },
  { src: slide10, alt: 'Wedding and private celebration with decor' },
];

  const packages = [
    {
      name: 'Essential Corporate / Event Package',
      price: 'KES 65,000',
      sub: 'Ideal for board meetings, seminars, and intimate gatherings up to 50 guests',
      featured: false,
      features: [
        'Professional PA sound system & wireless mics',
        'Basic stage wash & architectural lighting',
        'Standard event coordination & on-site technician',
        'Morning delivery, professional setup, and takedown',
        'Custom layout planning & venue walkthrough',
      ],
    },
    {
      name: 'Hyper Deluxe Production',
      price: 'KES 145,000',
      sub: 'Full-service audiovisual staging and d&eacute;cor for up to 150 attendees',
      featured: true,
      features: [
        'Advanced line-array sound & digital mixing console',
        'LED screen display or high-impact backdrop styling',
        'Immersive lighting rig and atmospheric effects',
        'Dedicated event producer & technical crew on standby',
        'Comprehensive generator backup coordination',
        'Full delivery, structural anchoring, and strike',
      ],
    },
    {
      name: 'Grand Carnival & Festival Suite',
      price: 'KES 280,000+',
      sub: 'Large-scale multi-zone production for concerts, church conventions & festivals',
      featured: false,
      features: [
        'Heavy-duty stage platform, trussing, & professional lighting',
        'Concert-grade line-array sound system and monitoring',
        'Clear-span marquee tents, flooring, and climate control',
        'Crowd control barriers, VIP seating, and lounge setups',
        'Complete technical crew, sound engineers, and stage managers',
        'End-to-end experiential production management across 6 counties',
      ],
    },
  ];

  const equipmentCategories = [
    {
      title: 'Audiovisual & Staging',
      detail: 'Clear sound, sharp visuals, and a polished stage keep every moment on point.',
      img: avImg,
      path: '/event-equipment-supplies',
    },
    {
      title: 'Décor, Backdrops & Styling',
      detail: 'Create a distinctive setting without coordinating separate stylists.',
      img: backdropsImg,
      path: '/event-equipment-supplies',
    },
    {
      title: 'Marquees, Tents & Canopies',
      detail: 'Protect guests and keep outdoor venues organized in changing weather.',
      img: canopiesImg,
      path: '/event-equipment-supplies',
    },
    {
      title: 'Event Supplies & Carts',
      detail: 'Cover seating, guest comfort, power, and practical needs in one plan.',
      img: concessionsImg,
      path: '/event-equipment-supplies',
    },
    {
      title: 'Lighting & Stage Effects',
      detail: 'Build the right atmosphere from the first arrival to the final reveal.',
      img: pastelImg,
      path: '/event-equipment-supplies',
    },
    {
      title: 'Delivery & On-Site Support',
      detail: 'Enter event day knowing equipment is tested and production is covered.',
      img: cakeTableImg,
      path: '/event-equipment-supplies',
    },
  ];

  const filteredGallery =
    activeTab === 'all'
      ? galleryImages
      : galleryImages.filter((item) => item.category === activeTab);

  return (
    <div className="min-h-screen bg-transparent  font-sans text-white antialiased selection:bg-[#F5D033] selection:text-[#0D0A0E] pt-20">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Anton&display=swap');

        .font-display-condensed {
          font-family: 'Anton', Impact, 'Arial Narrow', sans-serif;
          letter-spacing: 0.01em;
          text-transform: uppercase;
        }

        @keyframes marqueeLtr {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0%); }
        }

        @keyframes staxxReveal {
          from {
            opacity: 0;
            transform: translateY(18px);
            filter: blur(4px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
            filter: blur(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .staxx-carousel-image,
          .staxx-carousel-progress {
            transition-duration: 0.01ms !important;
          }

          .staxx-carousel-text {
            animation: none !important;
          }
        }
      `}</style>

      {/* 1. HERO SECTION */}
      <Hero handleLinkClick={handleLinkClick} />

      {/* LATEST EVENT */}
      <section className="border-b border-white/10 bg-[#0F2A2A]">
        <div className="mx-auto max-w-[1440px] px-6 py-20 md:px-10 md:py-28">
          <div className="mb-10 flex items-center justify-between border-b border-white/15 pb-5">
            <span className="text-[11px] font-semibold tracking-[0.16em] text-[#F5D033] uppercase">
               Event Spotlight 
            </span>
            <span className="text-[10px] tracking-[0.14em] text-[#9E9A9F] uppercase">
              Staxx Hyper &mdash; Organised
            </span>
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-14">
            <div className="flex flex-col justify-between">
              <div>
                <h2 className="font-display-condensed text-5xl font-normal leading-[0.92] text-white md:text-6xl">
                  Praxis Africa Gathering
                </h2>

                <div className="mt-8 border-l-2 border-[#F5D033] pl-5">
                  <p className="font-display-condensed text-2xl font-normal tracking-wide text-white">
                    28-30 October 2026
                  </p>
                  <p className="mt-1 text-sm tracking-[0.08em] text-[#C7C3C9] uppercase">
                    Nairobi, Kenya
                  </p>
                </div>

                <p className="mt-8 max-w-xl text-sm leading-7 text-[#C7C3C9] md:text-base">
                  A regional invitation-only forum for leading founders,
                  investors, philanthropists, builders, and innovative thinkers
                  who are motivated by their faith to address the major issues
                  of our time through redemptive venture building.
                </p>
              </div>

              <div className="mt-10 flex items-center gap-3 border-t border-white/15 pt-5">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#F5D033]" />
                <span className="text-[10px] font-semibold tracking-[0.14em] text-white uppercase">
                  Regional Forum &bull; Nairobi
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
              <div className="col-span-2 overflow-hidden border border-white/10 bg-[#141016] md:col-span-1 md:row-span-2">
                <img
                  src={latestEvent1}
                  alt="Praxis Africa Gathering event moment"
                  className="h-full min-h-[260px] w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.02] md:min-h-[520px]"
                />
              </div>

              {[latestEvent2, latestEvent3, latestEvent4, latestEvent5].map(
                (image, index) => (
                  <div
                    key={image}
                    className="overflow-hidden border border-white/10 bg-[#141016]"
                  >
                    <img
                      src={image}
                      alt={`Praxis Africa Gathering highlight ${index + 2}`}
                      className="aspect-[4/3] h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.03]"
                    />
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT / EDITORIAL SECTION */}
      <section className="border-b border-white/10 bg-[#0F2A2A]">


      {/* Top Infinite Image Strip (slows smoothly on hover) */}
        

       
      </section>

    <section className="border-b border-white/10 bg-[#0F2A2A]">
        

        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-6 py-20 md:px-10 md:py-28 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <h2 className="font-display-condensed text-xl md:text-4xl font-normal leading-[0.98] text-white md:text-5xl">
              Proven across 600+ events in 6 counties.
            </h2>
          </div>

          <div className="flex flex-col justify-between gap-5 md:gap-12 lg:border-l lg:border-white/10 lg:pl-12">
            <p className="text-xs md:text-sm leading-relaxed text-[#C7C3C9] md:text-base">
              Trusted for corporate events, weddings, graduations, family
              celebrations, and festivals, Staxx-HyperKids brings
              <span className="font-bold text-amber-600"> AV, décor, equipment,
              delivery, and on-site production</span> together under one team.
            </p>

            {/* Architectural Metric Strip */}
            <div className="grid grid-cols-1 gap-8 border-t border-white/15 pt-8 sm:grid-cols-3">
              <div>
                <span className="font-display-condensed block text-xl md:text-4xl font-normal text-white md:text-5xl">
                  600+
                </span>
                <span className="md:mt-2 block text-xs leading-relaxed text-[#9E9A9F]">
                  Events delivered across Nairobi and beyond
                </span>
              </div>

              <div className="sm:border-l sm:border-white/15 sm:pl-6">
                <span className="font-display-condensed block text-xl md:text-4xl font-normal text-white md:text-5xl">
                  Unified
                </span>
                <span className="md:mt-2 block text-xs leading-relaxed text-[#9E9A9F]">
                  One accountable team for every event element
                </span>
              </div>

              <div className="sm:border-l sm:border-white/15 sm:pl-6">
                <span className="font-display-condensed block text-xl md:text-4xl font-normal text-white md:text-5xl">
                  Counties
                </span>
                <span className="md:mt-2 block text-xs leading-relaxed text-[#9E9A9F]">
                  Nairobi, Kiambu, Nakuru, Machakos, Murang&rsquo;a &amp; Kajiado
                </span>
              </div>
            </div>
          </div>
        </div>


        <div className="border-b border-white/10 py-6 md:py-8">
          <InfiniteSlider speedOnHover={20} gap={24}>
            {SLIDER_IMAGES.map((img, idx) => (
              <img
                key={idx}
                src={img.src}
                alt={img.alt}
                className="aspect-square w-[140px] rounded-[4px] border border-white/10 object-cover md:w-[180px]"
              />
            ))}
          </InfiniteSlider>
        </div>
      </section>

      {/* 3. PROBLEM STATEMENT */}
      <section className="border-b border-white/10 bg-[#0F2A2A]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-6 py-20 md:px-10 md:py-28 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            
            <h2 className="font-display-condensed text-xl md:text-4xl font-normal leading-[0.98] text-white md:text-5xl">
              Planning a major event should not feel like managing a crisis.
            </h2>
          </div>

          <div className="lg:border-l lg:border-white/10 lg:pl-12">
            <p className="text-xs md:text-sm leading-relaxed text-[#C7C3C9] md:text-base">
              When AV, décor, equipment, power, venue requirements, and suppliers
              are handled by different teams, small oversights become expensive
              problems. Delays affect the guest experience, poor sound damages
              presentations, late delivery creates panic, and unclear pricing
              creates surprise costs on event day.
            </p>
            <p className="mt-6 text-sm leading-relaxed text-white md:text-base">
              Every missed cue is visible. Every delay costs confidence. You
              should not have to discover the gaps when guests are already arriving.
            </p>
          </div>
        </div>
      </section>

      {/* 4. THREE-STEP PROCESS */}
      <section className="border-b border-white/10 bg-[#0F2A2A]">
        <div className="mx-auto max-w-[1440px] px-6 py-20 md:px-10 md:py-28">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.6 }}
            className="mb-14 max-w-2xl"
          >
            <h2 className="font-display-condensed text-4xl font-normal leading-[0.98] text-white md:text-5xl">
              Your event, handled in <span className="text-[#F5D033]">3 simple steps.</span>
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-[#C7C3C9] md:text-base">
              Free initial consultation. Flexible scope. A clear quote before you commit.
            </p>
          </motion.div>

          <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-14">
            {[
              {
                step: 'Step 01',
                title: 'Tell Us What You Need',
                desc: 'Share your date, venue, guest count, and priorities. An estimate is enough to begin.',
              },
              {
                step: 'Step 02',
                title: 'Approve a Clear Proposal',
                desc: 'Receive an itemized KES quote covering equipment, logistics, crew, and setup.',
              },
              {
                step: 'Step 03',
                title: 'We Prepare and Deliver',
                desc: 'Our crew handles delivery, installation, power checks, styling, and on-site production.',
              },
            ].map((s, idx) => (
              <motion.div
                key={s.step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.55, delay: idx * 0.16 }}
                className="relative"
              >
                {idx < 2 && (
                  <motion.div
                    aria-hidden="true"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.35 + idx * 0.16 }}
                    className="absolute top-8 right-[-3.25rem] z-10 hidden h-px w-14 origin-left bg-[#F5D033]/70 lg:block"
                  >
                    <span className="absolute right-0 top-1/2 block -translate-y-1/2 translate-x-px border-y-[4px] border-l-[7px] border-y-transparent border-l-[#F5D033]" />
                  </motion.div>
                )}

                {idx > 0 && (
                  <motion.div
                    aria-hidden="true"
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: 0.15 + idx * 0.12 }}
                    className="absolute -top-10 left-8 h-10 w-px origin-top bg-[#F5D033]/70 lg:hidden"
                  >
                    <span className="absolute bottom-0 left-1/2 block -translate-x-1/2 translate-y-px border-x-[4px] border-t-[7px] border-x-transparent border-t-[#F5D033]" />
                  </motion.div>
                )}

                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="group flex min-h-[250px] flex-col border border-white/15 bg-[#141016] p-7"
                >
                  <div className="mb-10 flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center border border-[#F5D033]/70 text-sm font-semibold text-[#F5D033]">
                      0{idx + 1}
                    </span>
                    <span className="text-[10px] font-medium tracking-[0.16em] text-[#9E9A9F] uppercase">
                      {s.step}
                    </span>
                  </div>

                  <h3 className="font-display-condensed mb-4 text-3xl font-normal leading-tight tracking-wide text-white transition-colors group-hover:text-[#F5D033]">
                    {s.title}
                  </h3>
                  <p className="mt-auto text-sm leading-relaxed text-[#B5B0B8]">
                    {s.desc}
                  </p>
                </motion.div>
              </motion.div>
            ))}
          </div>

          {/* Flow destination */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="mt-12 grid grid-cols-1 border-t border-white/15 pt-8 md:grid-cols-[1fr_1.15fr] md:items-center"
          >
            <div className="border-b border-white/10 pb-8 md:border-r md:border-b-0 md:pr-8 md:pb-0">
              <div className="aspect-[16/7] w-full overflow-hidden bg-neutral-900 md:aspect-[16/6]">
                <img
                  src={pastelImg}
                  alt="Staxx Events technical production and stage setup in Nairobi"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="flex flex-col items-start gap-6 pt-8 md:pt-0 md:pl-8">
              <div>
                <span className="mb-3 block text-[10px] font-semibold tracking-[0.16em] text-[#F5D033] uppercase">
                  Ready to start?
                </span>
                <h3 className="font-display-condensed text-xl  md:text-3xl leading-tight text-white md:text-4xl">
                  Move from plan to production.
                </h3>
              </div>

              <motion.a
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
                  href="/request-event-quote"
                  onClick={(e) => handleLinkClick(e, '/request-event-quote')}
                  className="group inline-flex items-center gap-3 bg-white py-2 pr-2 pl-5 text-[11px] font-semibold tracking-[0.12em] text-[#0D0A0E] uppercase no-underline"
                >
                  <span>Get a free Quote</span>
                  <span className="flex h-7 w-7 items-center justify-center bg-[#0F2A2A] text-xs text-white">
                    &rarr;
                  </span>
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

     

      {/* 5. EQUIPMENT & SUPPLIES CATALOG PREVIEW */}
      <section className="overflow-hidden border-b border-white/10 bg-[#0F2A2A]">
        <div className="mx-auto max-w-[1440px] px-6 py-20 md:px-10 md:py-28">
          <div className="mb-12 flex flex-col justify-between gap-6 border-b border-white/15 pb-8 sm:mb-14 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display-condensed text-xl md:text-4xl font-normal leading-[0.98] text-white md:text-5xl">
                Everything your event needs to work beautifully
              </h2>
            </div>

            <a
              href="/event-equipment-supplies"
              onClick={(e) => handleLinkClick(e, '/event-equipment-supplies')}
              className="group inline-flex items-center gap-3 self-start bg-white py-1.5 pr-1.5 pl-4 text-xs font-semibold tracking-[0.14em] text-[#0D0A0E] uppercase no-underline transition-transform hover:scale-[1.02] sm:self-auto"
            >
              <span>View Equipment Catalog &rarr;</span>
              <span className="flex h-6 w-6 items-center justify-center bg-[#0F2A2A] text-xs text-white">
                &rarr;
              </span>
            </a>
          </div>

          {/* MOBILE ONLY: TINDER-STYLE SWIPEABLE CARD DECK */}
          <div className="sm:hidden">
            <div
              className="relative mx-auto h-[410px] w-full max-w-[360px] touch-pan-y select-none"
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              {equipmentCategories.map((cat, idx) => {
                const total = equipmentCategories.length;
                // Calculate circular stack position (0 = top card, 1 = behind, 2 = further behind)
                const position = (idx - activeCardIndex + total) % total;
                const isTop = position === 0;

                if (position > 2) return null; // Only render top 3 cards in stack

                const translateX = isTop ? dragOffset : 0;
                const translateY = position * 12;
                const scale = 1 - position * 0.05;
                const rotate = isTop ? dragOffset * 0.045 : 0;
                const opacity = position === 2 ? 0.45 : position === 1 ? 0.75 : 1;

                return (
                  <div
                    key={cat.title}
                    style={{
                      zIndex: 30 - position,
                      transform: `translate3d(${translateX}px, ${translateY}px, 0) scale(${scale}) rotate(${rotate}deg)`,
                      opacity,
                      transition: isDragging && isTop
                        ? 'none'
                        : 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.35s ease',
                    }}
                    className="absolute inset-0 flex flex-col border border-white/15 bg-[#141016] p-4 shadow-2xl"
                  >
                    <a
                      href={cat.path}
                      onClick={(e) => {
                        // Prevent accidental navigation while swiping
                        if (Math.abs(dragOffset) > 10) {
                          e.preventDefault();
                          return;
                        }
                        handleLinkClick(e, cat.path);
                      }}
                      className="flex h-full flex-col text-inherit no-underline"
                    >
                      <div className="relative mb-4 aspect-[4/3] w-full overflow-hidden border border-white/10 bg-[#1A161C]">
                        <img
                          src={cat.img}
                          alt={cat.title}
                          draggable={false}
                          className="h-full w-full object-cover"
                        />
                        <span className="absolute top-3 right-3 border border-white/20 bg-[#0F2A2A]/90 px-2.5 py-1 text-[10px] font-bold tracking-[0.14em] text-[#F5D033] uppercase">
                          0{idx + 1} / 0{total}
                        </span>
                      </div>

                      <h3 className="font-display-condensed mb-1.5 text-2xl font-normal tracking-wide text-white">
                        {cat.title}
                      </h3>

                      <p className="line-clamp-2 text-xs leading-relaxed text-[#9E9A9F]">
                        {cat.detail}
                      </p>

                      <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-3 text-[10px] font-semibold tracking-[0.14em] text-[#F5D033] uppercase">
                        <span>Tap to Explore</span>
                        <span>&larr; Swipe Left &rarr;</span>
                      </div>
                    </a>
                  </div>
                );
              })}
            </div>

            {/* Pagination Dots & Quick Controls */}
            <div className="mt-10 flex items-center justify-center gap-2.5">
              {equipmentCategories.map((cat, idx) => (
                <button
                  key={cat.title}
                  type="button"
                  aria-label={`View ${cat.title}`}
                  onClick={() => setActiveCardIndex(idx)}
                  className={`h-1.5 transition-all duration-300 ${
                    idx === activeCardIndex
                      ? 'w-7 bg-[#F5D033]'
                      : 'w-2 bg-white/25 hover:bg-white/50'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* TABLET & DESKTOP: 6 FEATURE GRID */}
          <div className="hidden grid-cols-1 gap-8 sm:grid sm:grid-cols-2 lg:grid-cols-3">
            {equipmentCategories.map((cat) => (
              <a
                key={cat.title}
                href={cat.path}
                onClick={(e) => handleLinkClick(e, cat.path)}
                className="group flex flex-col text-inherit no-underline"
              >
                <div className="mb-4 aspect-[4/3] w-full overflow-hidden border border-white/10 bg-[#1A161C]">
                  <img
                    src={cat.img}
                    alt={cat.title}
                    className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  />
                </div>

                <h3 className="font-display-condensed mb-1.5 text-2xl font-normal tracking-wide text-white transition-colors group-hover:text-[#F5D033]">
                  {cat.title}
                </h3>

                <p className="text-xs leading-relaxed text-[#9E9A9F]">
                  {cat.detail}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 6. VISUAL PORTFOLIO & FILTERABLE GALLERY */}
      <section className="border-b border-white/10 bg-[#0F2A2A]">
        <div className="mx-auto max-w-[1440px] px-6 py-20 md:px-10 md:py-28">
          <div className="mb-12 flex flex-col justify-between gap-8 border-b border-white/15 pb-8 lg:flex-row lg:items-end">
            <div>
              <h2 className="font-display-condensed text-4xl font-normal leading-[0.98] text-white md:text-5xl">
                Recent Projects &amp; Installations
              </h2>
            </div>

            {/* Minimal Editorial Filter Tabs */}
            <div className="flex flex-wrap gap-3">
              {[
                { id: 'all', label: 'All Projects' },
                { id: 'corporate', label: 'AudioVisual' },
                { id: 'celebrations', label: 'Celebrations' },
                { id: 'equipment', label: 'Equipments' },
              ].map((tab) => {
                const isSelected = activeTab === tab.id;

                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    aria-pressed={isSelected}
                    className={`cursor-pointer px-4 py-1.5 text-[8px] font-medium tracking-[0.14em] uppercase transition-all duration-200 ${
                      isSelected
                        ? 'bg-white text-[#0D0A0E]'
                        : 'border border-white/15 bg-transparent text-[#9E9A9F] hover:border-white/40 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-12 lg:grid-cols-3">
            {filteredGallery.map((item) => (
              <div key={item.title} className="group">
                <div className="mb-3 aspect-[4/3] w-full overflow-hidden border border-white/10 bg-[#1A161C] sm:mb-4">
                  <img
                    src={item.url}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-col gap-2 border-t border-white/15 pt-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <h3 className="text-xs leading-snug font-medium text-white sm:text-base">
                    {item.title}
                  </h3>

                  <span className="w-fit shrink-0 bg-white/10 px-2 py-0.5 text-[8px] tracking-[0.12em] text-[#F5D033] uppercase sm:px-2.5 sm:text-[10px] sm:tracking-[0.14em]">
                    {item.tag}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 flex justify-center border-t border-white/15 pt-8 sm:justify-end">
            <a
              href="/event-gallery"
              onClick={(e) => handleLinkClick(e, '/event-gallery')}
              className="group inline-flex items-center gap-3 bg-white py-2 pr-2 pl-5 text-xs font-semibold tracking-[0.14em] text-[#0D0A0E] uppercase no-underline transition-transform duration-200 hover:scale-[1.02]"
            >
              <span>Explore Full Gallery →</span>
              <span className="flex h-6 w-6 items-center justify-center bg-[#0F2A2A] text-xs text-white">
                &rarr;
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* 7. CLIENT TESTIMONIALS */}
      <section className="border-b border-white/10 bg-[#0F2A2A]">
        <div className="mx-auto max-w-[1440px] px-6 py-20 md:px-10 md:py-28">
          <div className="mb-14">
            <h2 className="font-display-condensed text-xl md:text-4xl font-normal leading-[0.98] text-white md:text-5xl">
              What corporate clients &amp; event planners say
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <blockquote className="flex flex-col justify-between gap-8 border border-white/15 bg-[#141016] p-8 md:p-10">
              <p className="text-xs font-normal leading-relaxed text-white/90 md:text-lg">
                “Staxx-HyperKids managed our corporate annual gala at Serena
                Hotel. Their sound engineering, LED screens, and stage lighting
                were world-class. Having AV and d&eacute;cor handled by one
                coordinated team eliminated all vendor stress.”
              </p>

              <footer className="border-t border-white/10 pt-5 text-xs tracking-[0.06em] text-[#9E9A9F]">
                <strong className="block font-semibold tracking-[0.14em] text-teal-500 uppercase">
                  Brenda Akinyi
                </strong>
                <span className="mt-1 block text-amber-600">
                  Corporate Events Manager &bull; Nairobi Business Awards
                </span>
              </footer>
            </blockquote>

            <blockquote className="flex flex-col justify-between gap-8 border border-white/15 bg-[#141016] p-8 md:p-10">
              <p className="text-xs font-normal leading-relaxed text-white md:text-lg">
                “We hired clear-span marquees, flooring, and audiovisual gear for
                our institution&rsquo;s graduation ceremony. Their technical crew
                arrived on schedule, tested all power lines, and maintained
                immaculate professional standards throughout the day.”
              </p>

              <footer className="border-t border-white/10 pt-5 text-xs tracking-[0.06em] text-[#9E9A9F]">
                <strong className="block font-semibold tracking-[0.14em] text-teal-500 uppercase">
                  Dr. James Kiprop
                </strong>
                <span className="mt-1 block text-amber-600">
                  Institutional Registrar &bull; Nakuru County
                </span>
              </footer>
            </blockquote>
          </div>
        </div>
      </section>

      {/* 8. HOMEPAGE FAQS */}
      <section className="border-b border-white/10 bg-[#0F2A2A]">
        <div className="mx-auto max-w-[1440px] px-6 py-20 md:px-10 md:py-28">
          <div className="mb-14 max-w-2xl">
            <span className="mb-4 block text-[11px] font-semibold tracking-[0.16em] text-[#F5D033] uppercase">
              Planning questions
            </span>
            <h2 className="font-display-condensed text-xl md:text-4xl font-normal leading-[0.98] text-white md:text-5xl">
              Before you enquire, you may be wondering&hellip;
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {[
              {
                question: 'What happens if I do not know my final guest count yet?',
                answer: 'Send an estimate. We can begin planning from a provisional number and adjust the setup once the final count is confirmed.',
              },
              {
                question: 'Can you work with my venue or event planner?',
                answer: 'Yes. We coordinate with venue management, planners, coordinators, and suppliers within our agreed scope.',
              },
              {
                question: 'Do I need to book everything as one package?',
                answer: 'No. You can hire one item or service, or combine AV, décor, equipment, logistics, and technical support into one plan.',
              },
              {
                question: 'How do payment and booking terms work?',
                answer: 'Your quote confirms the deposit, payment schedule, and terms for changes or cancellation before booking is confirmed.',
              },
              {
                question: 'What if weather or power becomes a problem?',
                answer: 'Where relevant, we plan for tents, flooring, backup power, and suitable equipment placement, and advise you on the safest setup.',
              },
            ].map((faq, idx) => (
              <details
                key={faq.question}
                open={idx === 0}
                className="border border-white/15 bg-amber-600 p-6 md:p-7"
              >
                <summary className="cursor-pointer list-none text-base font-medium text-teal-800 marker:hidden">
                  {faq.question}
                </summary>
                <p className="mt-4 border-t border-white/10 pt-4 text-sm leading-relaxed text-white">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FINAL CALL TO ACTION */}
      <section className="bg-[#0F2A2A] px-6 py-16 md:px-10 md:py-24">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-10 bg-[#EDEDED] px-8 py-14 text-[#0D0A0E] md:px-14 md:py-20 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            

            <h2 className="font-display-condensed mb-5 text-xl md:text-4xl font-normal leading-[0.96] text-[#0D0A0E] md:text-6xl">
              Make the whole event come together.
            </h2>

            <p className="text-xs md:text-sm leading-relaxed text-[#0D0A0E]/80 md:text-base">
              Get a clear plan and itemized quote for AV, d&eacute;cor,
              equipment, power, and on-site production—without juggling
              separate suppliers.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="/request-event-quote"
              onClick={(e) => handleLinkClick(e, '/request-event-quote')}
              className="group inline-flex items-center gap-3 bg-[#0F2A2A] py-2.5 pr-2.5 pl-6 text-xs font-semibold tracking-[0.14em] text-white uppercase no-underline transition-transform duration-200 hover:scale-[1.02]"
            >
              <span>Get My Free Quote</span>
              <span className="flex h-7 w-7 items-center justify-center bg-white text-xs text-[#0D0A0E]">
                &rarr;
              </span>
            </a>

            <a
              href="/contact"
              onClick={(e) => handleLinkClick(e, '/contact')}
              className="group inline-flex items-center gap-3 border border-[#0D0A0E]/30 bg-white py-2.5 pr-2.5 pl-6 text-xs font-semibold tracking-[0.14em] text-[#0D0A0E] uppercase no-underline transition-colors duration-200 hover:border-[#0D0A0E]"
            >
              <span>Ask us a Question</span>
              <span className="flex h-7 w-7 items-center justify-center bg-[#0F2A2A] text-xs text-white">
                &rarr;
              </span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}