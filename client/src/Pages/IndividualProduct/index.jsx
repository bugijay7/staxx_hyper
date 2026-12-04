import React, { useState, useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

import RcfNxl24Mk2 from '../../assets/inventory/RCF NXL24-AS MK II.png';
import RcfSub8006 from '../../assets/inventory/RCF SUB 8006-AS.png';
import YamahaCl5 from '../../assets/inventory/Yamaha CL5 Digital Mixer.png';
import MovingHeads from '../../assets/inventory/Moving Heads.png';

export default function IndividualProduct({ onNavigate, productData }) {
  const [activeImage, setActiveImage] = useState(0);
  const [rentalDays, setRentalDays] = useState(1);
  const [includeTechnician, setIncludeTechnician] = useState(true);

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: 'ease-out-cubic',
    });
  }, []);

  useEffect(() => {
    setActiveImage(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [productData]);

  const handleLinkClick = (e, path, data = null) => {
    if (e.metaKey || e.ctrlKey || e.button === 1) return;
    if (onNavigate) {
      e.preventDefault();
      onNavigate(path, data);
    }
  };

  const product = productData || {
    id: 'pa-02',
    title: 'RCF NXL24-AS MK II',
    category: 'P.A. System & Accessories',
    priceNumeric: 7500,
    price: 'Ksh. 7,500 / day',
    desc: 'Upgraded high-output active column array featuring FiRPHASE linear processing and 50% more amplification power for demanding medium-to-large venues.',
    specs: [
      '2,100W Peak Class-D Amplifier',
      '132 dB Max SPL | FiRPHASE DSP',
      'PowerCON TRUE1 IN/OUT Connectors',
    ],
    img: RcfNxl24Mk2,
  };

  const images = product.images?.length
    ? product.images
    : [product.img || RcfNxl24Mk2];

  const basePrice = product.priceNumeric || 7500;
  const techFee = includeTechnician ? 5000 : 0;
  const totalPrice = basePrice * rentalDays + techFee;

  const whatsappNumber = '254780979777';
  const whatsappMessage = encodeURIComponent(
    `Hello Staxx-HyperKids, I would like to enquire about the availability of the following equipment:\n\n` +
      `• *Equipment:* ${product.title} (${product.id || 'PA-02'})\n` +
      `• *Category:* ${product.category}\n` +
      `• *Rate:* ${product.price || `Ksh. ${basePrice.toLocaleString()} / day`}\n` +
      `• *Duration:* ${rentalDays} ${rentalDays === 1 ? 'Day' : 'Days'}\n` +
      `• *On-Site Technician:* ${includeTechnician ? 'Yes (+Ksh. 5,000)' : 'No'}\n` +
      `• *Estimated Total:* Ksh. ${totalPrice.toLocaleString()}\n\n` +
      `Please confirm availability for my eventcd.`
  );
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  const complementaryItems = [
    {
      id: 'sub-02',
      title: 'RCF SUB 8006-AS',
      category: 'Sub Woofers',
      priceNumeric: 12500,
      price: 'Ksh. 12,500 / each',
      desc: 'Dual 18-inch high-output active subwoofer built for large concerts and festivals requiring massive low-frequency headroom and fast transient response.',
      specs: [
        '5,000W Peak / 2,500W RMS Digital Amp',
        'Dual 18" Long-Excursion Woofers',
        '141 dB Max SPL | Built-In Delay & Cardioid',
      ],
      img: RcfSub8006,
    },
    {
      id: 'mix-l01',
      title: 'Yamaha CL5 Digital Mixer',
      category: 'Mixing Systems (Large Format)',
      priceNumeric: 60000,
      price: 'Ksh. 60,000 / day',
      desc: 'Industry-standard 72-mono + 8-stereo channel touring digital console with Centralogic interface, Rupert Neve Designs Portico processing, and Dante networking.',
      specs: [
        '72 Mono + 8 Stereo Input Channels',
        '34 Motorized Faders (16+8+8+2 Layout)',
        'Dual Dante Ports & Premium Virtual Rack FX',
      ],
      img: YamahaCl5,
    },
    {
      id: 'lt-02',
      title: 'Moving Heads',
      category: 'Stage Lights',
      priceNumeric: 8500,
      price: 'Ksh. 8,500 / day',
      desc: 'High-intensity pan-and-tilt beam/spot/wash moving head fixtures featuring rotating gobos, prisms, and razor-sharp aerial beams for dynamic concert shows.',
      specs: [
        '540° Pan / 270° Tilt High-Speed Motors',
        'Gobo Wheel, Rotating Prism & Strobe FX',
        'DMX-512 Control with Omega Truss Clamps',
      ],
      img: MovingHeads,
    },
  ];

  return (
    <div className="min-h-screen bg-[#0F2A2A] pt-20 font-sans text-white antialiased selection:bg-[#F5D033] selection:text-[#0D0A0E] md:pt-24">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Anton&display=swap');
        .font-display-condensed {
          font-family: 'Anton', Impact, 'Arial Narrow', sans-serif;
          letter-spacing: 0.01em;
          text-transform: uppercase;
        }
      `}</style>

      {/* 1. BREADCRUMB & HEADER */}
      <section className="border-b border-white/10 bg-[#0F2A2A]">
        <div
          className="mx-auto max-w-[1440px] px-6 pt-8 pb-12 md:px-10 md:pt-12 md:pb-16"
          data-aos="fade-down"
        >
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-4 text-[11px] font-medium tracking-[0.16em] text-[#9E9A9F] uppercase">
            <div className="flex items-center gap-3">
              <a
                href="/event-equipment-supplies"
                onClick={(e) => handleLinkClick(e, '/event-equipment-supplies')}
                className="text-white no-underline transition-colors hover:text-[#F5D033]"
              >
                &larr; Back to Equipment Catalog
              </a>
              <span className="text-white/30">&bull;</span>
              <span className="text-[#F5D033]">{product.category}</span>
            </div>
            <span className="bg-white/10 px-3 py-1 text-[10px] text-white">
              Item ID: {product.id || 'PA-02'}
            </span>
          </div>

          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[1.4fr_1fr]">
            {/* Left: Image Gallery */}
            <div className="space-y-4" data-aos="fade-up">
              <div className="aspect-[16/11] w-full overflow-hidden border border-white/10 bg-[#1B171E]">
                <img
                  src={images[activeImage] || product.img}
                  alt={product.title}
                  className="h-full w-full object-cover transition-all duration-500"
                />
              </div>

              {/* Thumbnails (only rendered if product has multiple gallery images) */}
              {images.length > 1 && (
                <div className="grid grid-cols-3 gap-4">
                  {images.map((imgUrl, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveImage(idx)}
                      className={`aspect-[16/11] cursor-pointer overflow-hidden border-2 bg-[#1B171E] transition-all ${
                        activeImage === idx
                          ? 'border-[#F5D033] opacity-100'
                          : 'border-white/10 opacity-55 hover:border-white/40 hover:opacity-100'
                      }`}
                    >
                      <img src={imgUrl} alt="" className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right: Product Info & Rental Configurator */}
            <div
              className="flex flex-col justify-between border border-white/15 bg-[#141016] p-8 md:p-10"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <div>
                <span className="mb-3 inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.16em] text-[#F5D033] uppercase">
                  <span>&#10022;</span> Professional Equipment Hire
                </span>
                <h1 className="font-display-condensed mb-4 text-3xl font-normal leading-[0.98] tracking-wide text-white md:text-5xl">
                  {product.title}
                </h1>

                <div className="mb-6 flex flex-wrap items-baseline gap-3 border-b border-white/10 pb-6">
                  <span className="font-display-condensed text-3xl font-normal text-white md:text-4xl">
                    {product.price || `Ksh. ${basePrice.toLocaleString()} / day`}
                  </span>
                  <span className="bg-white/10 px-3 py-1 text-[10px] font-medium tracking-[0.12em] text-[#D1CDD3] uppercase">
                    Includes Delivery &amp; Setup in Nairobi
                  </span>
                </div>

                <p className="mb-8 text-sm leading-relaxed text-[#C7C3C9] md:text-base">
                  {product.desc}
                </p>

                {/* Specs List */}
                <div className="mb-8 space-y-3 border-t border-white/10 pt-6">
                  <h3 className="text-xs font-bold tracking-[0.16em] text-white uppercase">
                    Technical Specifications:
                  </h3>
                  <ul className="space-y-2.5 text-sm text-[#D1CDD3]">
                    {(product.specs || []).map((spec, sIdx) => (
                      <li key={sIdx} className="flex items-center gap-2.5">
                        <span className="h-1.5 w-1.5 shrink-0 bg-[#F5D033]" />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Interactive Configurator */}
                <div className="space-y-6 border-t border-white/10 pt-6">
                  <div>
                    <label className="mb-3 block text-xs font-bold tracking-[0.14em] text-[#C7C3C9] uppercase">
                      Rental Duration (Days):
                    </label>
                    <div className="flex flex-wrap items-center gap-3">
                      {[1, 2, 3, 7].map((days) => (
                        <button
                          key={days}
                          type="button"
                          onClick={() => setRentalDays(days)}
                          className={`cursor-pointer px-4 py-2 text-xs font-semibold tracking-[0.14em] uppercase transition-all ${
                            rentalDays === days
                              ? 'bg-[#F5D033] text-[#0D0A0E]'
                              : 'border border-white/20 bg-[#1A161D] text-white hover:border-white'
                          }`}
                        >
                          {days} {days === 1 ? 'Day' : 'Days'}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4 border border-white/10 bg-[#1A161D] p-4">
                    <div>
                      <span className="block text-xs font-semibold tracking-[0.12em] text-white uppercase">
                        Dedicated On-Site Technician / Sound Engineer
                      </span>
                      <span className="mt-1 block text-[11px] text-[#9E9A9F]">
                        +Ksh. 5,000 flat setup &amp; operation fee
                      </span>
                    </div>
                    <input
                      type="checkbox"
                      checked={includeTechnician}
                      onChange={(e) => setIncludeTechnician(e.target.checked)}
                      className="h-4 w-4 cursor-pointer accent-[#F5D033]"
                    />
                  </div>
                </div>
              </div>

              {/* Total & WhatsApp Booking Action */}
              <div className="mt-10 border-t border-white/10 pt-6">
                <div className="mb-6 flex items-baseline justify-between">
                  <span className="text-xs font-medium tracking-[0.14em] text-[#9E9A9F] uppercase">
                    Estimated Total ({rentalDays} {rentalDays === 1 ? 'Day' : 'Days'}):
                  </span>
                  <span className="font-display-condensed text-3xl font-normal text-[#F5D033]">
                    Ksh. {totalPrice.toLocaleString()}
                  </span>
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex w-full items-center justify-between bg-white py-2.5 pr-2.5 pl-6 text-xs font-bold tracking-[0.14em] text-[#0D0A0E] uppercase no-underline transition-transform duration-200 hover:scale-[1.01] hover:bg-[#F5D033]"
                >
                  <span>Book This Equipment on WhatsApp &rarr;</span>
                  <span className="flex h-7 w-7 items-center justify-center bg-[#0F2A2A] text-xs text-white transition-transform duration-200 group-hover:translate-x-0.5">
                    &rarr;
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. RELATED ITEMS / CATALOG CROSS-SELL */}
      <section className="border-b border-white/10 bg-[#0F2A2A]">
        <div className="mx-auto max-w-[1440px] px-6 py-16 md:px-10 md:py-24">
          <div className="mb-12 flex flex-col justify-between gap-6 border-b border-white/15 pb-6 sm:flex-row sm:items-end">
            <div>
              <span className="mb-2 block text-[11px] font-medium tracking-[0.16em] text-[#9E9A9F] uppercase">
                Complementary Gear
              </span>
              <h2 className="font-display-condensed text-3xl font-normal text-white md:text-5xl">
                Frequently Rented Together <span className="text-[#F5D033]">&#10022;</span>
              </h2>
            </div>
            <a
              href="/event-equipment-supplies"
              onClick={(e) => handleLinkClick(e, '/event-equipment-supplies')}
              className="group inline-flex items-center gap-3 self-start bg-white py-2 pr-2 pl-5 text-xs font-semibold tracking-[0.14em] text-[#0D0A0E] uppercase no-underline transition-transform hover:scale-[1.02] hover:bg-[#F5D033] sm:self-auto"
            >
              <span>View All Catalog &rarr;</span>
              <span className="flex h-6 w-6 items-center justify-center bg-[#0F2A2A] text-xs text-white">
                &rarr;
              </span>
            </a>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {complementaryItems.map((rel) => (
              <div
                key={rel.id}
                className="group border border-white/15 bg-[#141016] p-5 transition-all duration-200 hover:border-[#F5D033]/70"
              >
                <div className="mb-4 aspect-[16/11] w-full overflow-hidden border border-white/10 bg-[#1B171E]">
                  <img
                    src={rel.img}
                    alt={rel.title}
                    className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  />
                </div>
                <span className="mb-1 block text-[10px] font-bold tracking-[0.14em] text-[#F5D033] uppercase">
                  {rel.category}
                </span>
                <h3 className="font-display-condensed mb-3 text-2xl font-normal tracking-wide text-white transition-colors group-hover:text-[#F5D033]">
                  {rel.title}
                </h3>
                <div className="flex items-center justify-between border-t border-white/10 pt-4">
                  <span className="text-xs font-semibold tracking-[0.1em] text-[#F5D033]">
                    {rel.price}
                  </span>
                  <a
                    href="/event-equipment/sample-product"
                    onClick={(e) => handleLinkClick(e, '/event-equipment/sample-product', rel)}
                    className="border border-white/20 px-3.5 py-1 text-[10px] font-semibold tracking-[0.14em] text-white uppercase no-underline transition-colors hover:border-white hover:bg-white hover:text-[#0D0A0E]"
                  >
                    View Details
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. BOTTOM CTA */}
      <section className="bg-[#0F2A2A] px-6 py-16 md:px-10 md:py-24">
        <div
          className="mx-auto flex max-w-[1440px] flex-col justify-between gap-10 bg-[#EDEDED] px-8 py-14 text-[#0D0A0E] md:px-14 md:py-20 lg:flex-row lg:items-end"
          data-aos="fade-up"
        >
          <div className="max-w-2xl">
            
            <h2 className="font-display-condensed mb-5 text-4xl font-normal leading-[0.96] text-[#0D0A0E] md:text-6xl">
              Ready to Secure This Equipment for Your Event Date?
            </h2>
            <p className="text-sm leading-relaxed text-[#0D0A0E]/80 md:text-base">
              Our technical logistics team at Commerce House, Nairobi coordinates
              delivery, precision tuning, sound engineering, and strike across
              Nairobi, Kiambu, Nakuru, Machakos, Murang&rsquo;a, and Kajiado.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="/request-event-quote"
              onClick={(e) => handleLinkClick(e, '/request-event-quote')}
              className="group inline-flex items-center gap-3 bg-[#0F2A2A] py-2.5 pr-2.5 pl-6 text-xs font-semibold tracking-[0.14em] text-white uppercase no-underline transition-transform duration-200 hover:scale-[1.02]"
            >
              <span>Proceed to Booking &rarr;</span>
              <span className="flex h-7 w-7 items-center justify-center bg-white text-xs text-[#0D0A0E]">
                &rarr;
              </span>
            </a>
            <a
              href="/contact"
              onClick={(e) => handleLinkClick(e, '/contact')}
              className="group inline-flex items-center gap-3 border border-[#0D0A0E]/30 bg-white py-2.5 pr-2.5 pl-6 text-xs font-semibold tracking-[0.14em] text-[#0D0A0E] uppercase no-underline transition-colors duration-200 hover:border-[#0D0A0E]"
            >
              <span>Speak with an Engineer</span>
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