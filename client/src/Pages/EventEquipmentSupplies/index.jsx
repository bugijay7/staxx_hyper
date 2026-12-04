import React, { useState, useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

// Replace these filenames with the exact filenames inside your src/assets/inventory/ folder
import RcfNxl24Mk1 from '../../assets/inventory/RCF NXL24-AS MK I.png';
import RcfNxl24Mk2 from '../../assets/inventory/RCF NXL24-AS MK II.png';
import Nxl24FlyGear from '../../assets/inventory/NXL24-AS Fly Gear.png';
import ATrussFlyGear from '../../assets/inventory/A-Truss Fly Gear.png';
import RcfNxl44Mk2 from '../../assets/inventory/RCF NXL44-AS MKII.png';
import Nxl44FlyGear from '../../assets/inventory/NXL44-AS Fly Gear.png';
import RcfArt915 from '../../assets/inventory/RCF ART 915-A.png';
import DbTechT12 from '../../assets/inventory/DB Technologies T12.png';
import DbTechT4 from '../../assets/inventory/DB Technologies T4.png';
import DbT12FlyGear from '../../assets/inventory/DB T12 Fly Gear.png';
import DbT4FlyGear from '../../assets/inventory/DB T4 Fly Gear.png';

import RcfSub8004 from '../../assets/inventory/RCF SUB 8004 AS.png';
import RcfSub8006 from '../../assets/inventory/RCF SUB 8006-AS.png';
import RcfSub9006 from '../../assets/inventory/RCF SUB 9006-AS.png';
import RcfSub9007 from '../../assets/inventory/RCF SUB 9007-AS.png';

import RcfArt912 from '../../assets/inventory/RCF ART 912-A.png';
import RcfArt712 from '../../assets/inventory/RCF ART 712-A.png';
import BehringerP2 from '../../assets/inventory/Behringer P2.png';
import ShureSe215 from '../../assets/inventory/Shure SE215.png';

import YamahaMg16u from '../../assets/inventory/Yamaha MG16U Analogue Mixer.png';
import BehringerXr18 from '../../assets/inventory/XR18 Rack Digital Mixer.png';
import AhSq5 from '../../assets/inventory/A&H SQ5 Digital Mixer.png';
import AhAr2412 from '../../assets/inventory/A&H AR2412 Stage Box.png';

import YamahaCl5 from '../../assets/inventory/Yamaha CL5 Digital Mixer.png';
import AhSq7 from '../../assets/inventory/A&H SQ7 Digital Mixer.png';
import YamahaRio3224 from '../../assets/inventory/Yamaha CL5 RIO3224-D2.png';

import ShureRfDist from '../../assets/inventory/Shure RF Antennae Distribution.png';
import ShureBlxSm58 from '../../assets/inventory/Shure BLX Handheld SM 58 Mic.png';
import ShureSlxdSm58 from '../../assets/inventory/Shure SLXD Handheld SM58 Mic.png';
import SennheiserG3Iem from '../../assets/inventory/Sennheiser G3 In Ear.png';

import ShureDrumKit from '../../assets/inventory/Shure 7pc Drumkit Mic Set.png';
import ShureSm58Wired from '../../assets/inventory/Shure SM58 Wired Mic.png';
import PassiveDi from '../../assets/inventory/Passive DI Boxes.png';
import Snake24Ch from '../../assets/inventory/24 Channel Snake Cable.png';

import YamahaMotifXf8 from '../../assets/inventory/Yamaha Motif XF8.png';
import BassElectricGuitar from '../../assets/inventory/Bass Electric Guitar.png';
import GuitarCombos from '../../assets/inventory/Guitar Combos.png';
import YamahaStageCustom from '../../assets/inventory/Yamaha Stage Custom Drumkit.png';

import LedParcans from '../../assets/inventory/LED Parcans.png';
import MovingHeads from '../../assets/inventory/Moving Heads.png';
import FresnelLights from '../../assets/inventory/Fresnel Lights.png';
import ProfileLights from '../../assets/inventory/Profile Lights.png';

import Laser3d from '../../assets/inventory/3D Laser Machine.png';
import HeavyFog from '../../assets/inventory/Heavy Fog Machine.png';
import SmokeMachine from '../../assets/inventory/Smoke Machine.png';
import AvolitesConsole from '../../assets/inventory/Avolites Lighting Console.png';

import LedPanelP29 from '../../assets/inventory/P2.9 0.52m x 0.52m.png';
import LedDanceFloor from '../../assets/inventory/Interactive LED Dance Floor 5m x 5m.png';
import LedProcessor from '../../assets/inventory/LED Processor.png';
import VideoSwitcher from '../../assets/inventory/Video Switcher.png';

import StageBoardOrdinary from '../../assets/inventory/1.2m x 1.2m Ordinary Board.png';
import StageBoardGlass from '../../assets/inventory/1.2m x 1.2m Glass Board.png';
import AluminumTruss from '../../assets/inventory/Aluminum Truss (200mm x 200mm).png';
import CrowdBarrier from '../../assets/inventory/Crowd Barrier (2m x 1.025m).png';

import Generator22kva from '../../assets/inventory/22kVA Generator (Without Fuel).png';
import Generator50kva from '../../assets/inventory/50kVA Generator (Without Fuel).png';
import Generator100kva from '../../assets/inventory/100kVA Generator (Without Fuel).png';

import XlrCable10m from '../../assets/inventory/XLR to XLR Signal Cable 10m.png';
import PowerCable10m from '../../assets/inventory/10m 2.5mm Power Cable.png';
import CableRamp1m from '../../assets/inventory/1m Rubber Cable Ramp.png';
import PowerDb63a from '../../assets/inventory/63Amp 8Way Power DB.png';
import MobileSurveillanceLightTowers from '../../assets/inventory/Mobile_surveillance_light_towers.jpeg';


export default function EventEquipmentSupplies({
  onNavigate,
  selectedCategoryProp = 'All',
  selectedCategory: navSelectedCategory,
}) {
  const [selectedCategory, setSelectedCategory] = useState(navSelectedCategory ?? selectedCategoryProp);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: 'ease-out-cubic',
    });
  }, []);

  const handleLinkClick = (e, path) => {
    if (e.metaKey || e.ctrlKey || e.button === 1) return;
    if (onNavigate) {
      e.preventDefault();
      onNavigate(path);
    }
  };

  const handleSelectProduct = (e, product) => {
    if (e.metaKey || e.ctrlKey || e.button === 1) return;
    e.preventDefault();
    if (onNavigate) {
      onNavigate('/event-equipment/sample-product', product);
    }
  };

  const inventory = [
    // P.A. SYSTEM & ACCESSORIES
    {
      id: 'pa-01',
      title: 'RCF NXL24-AS MK I',
      category: 'P.A. System & Accessories',
      priceNumeric: 6500,
      price: 'Ksh. 6,500 / day',
      desc: 'Active two-way column line-array speaker delivering focused vocal clarity and controlled dispersion for live bands, corporate stages, and speech reinforcement.',
      specs: ['1,400W Peak Class-D Bi-Amp', '4 x 6" Woofers + 2.5" HF Driver', '131 dB Max SPL | 100° x 30° Coverage'],
      img: RcfNxl24Mk1,
    },
    {
      id: 'pa-02',
      title: 'RCF NXL24-AS MK II',
      category: 'P.A. System & Accessories',
      priceNumeric: 7500,
      price: 'Ksh. 7,500 / day',
      desc: 'Upgraded high-output active column array featuring FiRPHASE linear processing and 50% more amplification power for demanding medium-to-large venues.',
      specs: ['2,100W Peak Class-D Amplifier', '132 dB Max SPL | FiRPHASE DSP', 'PowerCON TRUE1 IN/OUT Connectors'],
      img: RcfNxl24Mk2,
    },
    {
      id: 'pa-03',
      title: 'NXL24-AS Fly Gear',
      category: 'P.A. System & Accessories',
      priceNumeric: 4500,
      price: 'Ksh. 4,500 / pair',
      desc: 'Dedicated steel rigging fly bars and quick-lock hardware engineered for safe overhead suspension and tilt-angle alignment of NXL24-AS column arrays.',
      specs: ['Sold & Rented as a Pair', 'Quick-Lock Pin Rigging System', 'Load-Rated Steel Construction'],
      img: Nxl24FlyGear,
    },
    {
      id: 'pa-04',
      title: 'A-Truss Fly Gear',
      category: 'P.A. System & Accessories',
      priceNumeric: 13000,
      price: 'Ksh. 13,000 / each',
      desc: 'Heavy-duty ground-support and overhead A-truss suspension frame built to hoist line-array PA clusters safely at outdoor concerts and festivals.',
      specs: ['Rented Per Unit (Each)', 'High-Load Structural Aluminum/Steel', 'Compatible with Chain Hoists & Shackles'],
      img: ATrussFlyGear,
    },
    {
      id: 'pa-05',
      title: 'RCF NXL44-AS MKII',
      category: 'P.A. System & Accessories',
      priceNumeric: 13000,
      price: 'Ksh. 13,000 / day',
      desc: 'Flagship active two-way array speaker equipped with triple 10-inch neodymium woofers for long-throw projection and high-impact concert sound.',
      specs: ['2,100W Peak Class-D Bi-Amp', '3 x 10" Neodymium Woofers + 3" Voice Coil', '135 dB Max SPL | 100° x 25° Pattern'],
      img: RcfNxl44Mk2,
    },
    {
      id: 'pa-06',
      title: 'NXL44-AS Fly Gear',
      category: 'P.A. System & Accessories',
      priceNumeric: 5000,
      price: 'Ksh. 5,000 / pair',
      desc: 'Precision-engineered rigging brackets and suspension bars built specifically for flying and coupling RCF NXL44-AS MKII enclosures.',
      specs: ['Sold & Rented as a Pair', 'Integrated Quick-Lock Pins', 'Tour-Grade Powder-Coated Steel'],
      img: Nxl44FlyGear,
    },
    {
      id: 'pa-07',
      title: 'RCF ART 915-A',
      category: 'P.A. System & Accessories',
      priceNumeric: 8000,
      price: 'Ksh. 8,000 / day',
      desc: 'Versatile 15-inch active full-range loudspeaker delivering deep low-end punch and crystal-clear highs for DJs, live bands, and standalone PA setups.',
      specs: ['2,100W Peak Class-D Bi-Amp', '15" Woofer + 1.75" Compression Driver', '131 dB Max SPL | Linear/Boost/Stage Modes'],
      img: RcfArt915,
    },
    {
      id: 'pa-08',
      title: 'DB Technologies T12',
      category: 'P.A. System & Accessories',
      priceNumeric: 10000,
      price: 'Ksh. 10,000 / day',
      desc: 'Three-way active line-array module with neodymium transducers and digital DSP control, built for large-scale concerts and long-throw outdoor reinforcement.',
      specs: ['1,400W Digipro G2 Tri-Amp System', '12" LF + 6.5" MF + Dual 1" HF Drivers', 'RDNet Network Control & Splay Angles'],
      img: DbTechT12,
    },
    {
      id: 'pa-09',
      title: 'DB Technologies T4',
      category: 'P.A. System & Accessories',
      priceNumeric: 6500,
      price: 'Ksh. 6,500 / day',
      desc: 'Compact three-way active line-array element offering wide horizontal dispersion and crisp vocal definition for corporate events, theaters, and mid-sized stages.',
      specs: ['420W RMS Digipro Class-D Amp', '6.5" Woofer + 6.5" Mid + Dual 1" Tweeters', 'Lightweight Polypropylene Tour Enclosure'],
      img: DbTechT4,
    },
    {
      id: 'pa-10',
      title: 'DB T12 Fly Gear',
      category: 'P.A. System & Accessories',
      priceNumeric: 5000,
      price: 'Ksh. 5,000 / pair',
      desc: 'Structural flybar frames designed for suspending and aiming DB Technologies DVA T12 line-array clusters from overhead trusses or hoists.',
      specs: ['Sold & Rented as a Pair', 'Multi-Point Pick-Up Holes for Tilt Control', 'Certified Load-Bearing Steel Frame'],
      img: DbT12FlyGear,
    },
    {
      id: 'pa-11',
      title: 'DB T4 Fly Gear',
      category: 'P.A. System & Accessories',
      priceNumeric: 4000,
      price: 'Ksh. 4,000 / pair',
      desc: 'Dedicated rigging flybars for hanging or ground-stacking DB Technologies DVA T4 line-array cabinets with accurate vertical splay.',
      specs: ['Sold & Rented as a Pair', 'Supports Flown or Stacked Configurations', 'Fast-Pin Rigging Integration'],
      img: DbT4FlyGear,
    },

    // SUB WOOFERS
    {
      id: 'sub-01',
      title: 'RCF SUB 8004 AS',
      category: 'Sub Woofers',
      priceNumeric: 7500,
      price: 'Ksh. 7,500 / each',
      desc: 'High-power 18-inch active bass reflex subwoofer engineered to deliver tight, punchy low-end reinforcement for live bands, clubs, and corporate PA systems.',
      specs: ['2,500W Peak / 1,250W RMS Class-D', '18" Hyper-Vented Woofer (4" Voice Coil)', '136 dB Max SPL | Cardioid & Delay DSP'],
      img: RcfSub8004,
    },
    {
      id: 'sub-02',
      title: 'RCF SUB 8006-AS',
      category: 'Sub Woofers',
      priceNumeric: 12500,
      price: 'Ksh. 12,500 / each',
      desc: 'Dual 18-inch high-output active subwoofer built for large concerts and festivals requiring massive low-frequency headroom and fast transient response.',
      specs: ['5,000W Peak / 2,500W RMS Digital Amp', 'Dual 18" Long-Excursion Woofers', '141 dB Max SPL | Built-In Delay & Cardioid'],
      img: RcfSub8006,
    },
    {
      id: 'sub-03',
      title: 'RCF SUB 9006-AS',
      category: 'Sub Woofers',
      priceNumeric: 15000,
      price: 'Ksh. 15,000 / each',
      desc: 'Touring-grade dual 18-inch neodymium subwoofer delivering extreme sub-bass pressure and RDNet networked control for flagship live productions.',
      specs: ['7,200W Peak / 3,600W RMS Amplifier', 'Dual 18" Neodymium Woofers | 142 dB SPL', 'RDNet Remote Monitoring & Control'],
      img: RcfSub9006,
    },
    {
      id: 'sub-04',
      title: 'RCF SUB 9007-AS',
      category: 'Sub Woofers',
      priceNumeric: 25000,
      price: 'Ksh. 25,000 / each',
      desc: 'Ultra-heavyweight dual 21-inch active subwoofer reaching down to 20 Hz, built for stadium concerts, mega-festivals, and earth-shaking bass reproduction.',
      specs: ['7,200W Peak / 3,600W RMS Class-D', 'Dual 21" Neodymium Woofers (20 Hz - 400 Hz)', '141 dB Max SPL | RDNet & Cardioid Ready'],
      img: RcfSub9007,
    },

    // MONITORING SYSTEM
    {
      id: 'mon-01',
      title: 'RCF ART 912-A',
      category: 'Monitoring System',
      priceNumeric: 4500,
      price: 'Ksh. 4,500 / day',
      desc: 'High-clarity 12-inch active multi-purpose speaker with dedicated Stage wedge geometry and FiRPHASE processing for feedback-resistant on-stage artist monitoring.',
      specs: ['2,100W Peak Class-D Bi-Amp', '12" Woofer + 1.75" Compression Driver', '130 dB Max SPL | Angled Floor Monitor Design'],
      img: RcfArt912,
    },
    {
      id: 'mon-02',
      title: 'RCF ART 712-A',
      category: 'Monitoring System',
      priceNumeric: 3500,
      price: 'Ksh. 3,500 / day',
      desc: 'Lightweight 12-inch powered stage monitor and side-fill speaker offering clean vocal intelligibility and reliable output for performers and speakers.',
      specs: ['1,400W Peak Class-D Amplifier', '12" High-Power Woofer + 1" HF Driver', '129 dB Max SPL | Dual-Angle Wedge Cabinet'],
      img: RcfArt712,
    },
    {
      id: 'mon-03',
      title: 'Behringer P2',
      category: 'Monitoring System',
      priceNumeric: 2500,
      price: 'Ksh. 2,500 / day',
      desc: 'Ultra-compact wired personal in-ear monitor beltpack amplifier giving drummers, keyboardists, and vocalists personal headphone volume control on stage.',
      specs: ['Locking XLR/TRS Combo Input', 'Stereo/Mono Source Switch', 'Belt-Clip Chassis with 3.5mm Headphone Out'],
      img: BehringerP2,
    },
    {
      id: 'mon-04',
      title: 'Shure SE215',
      category: 'Monitoring System',
      priceNumeric: 3000,
      price: 'Ksh. 3,000 / day',
      desc: 'Sound-isolating professional in-ear monitor earphones blocking up to 37 dB of stage bleed while delivering detailed, warm audio for live musicians.',
      specs: ['Single Dynamic MicroDriver', 'Up to 37 dB Ambient Noise Isolation', 'Secure Over-the-Ear Wireform Cable'],
      img: ShureSe215,
    },

    // MIXING SYSTEMS (SMALL FORMAT)
    {
      id: 'mix-s01',
      title: 'Yamaha MG16U Analogue Mixer',
      category: 'Mixing Systems (Small Format)',
      priceNumeric: 3000,
      price: 'Ksh. 3,000 / day',
      desc: '16-channel analogue mixing console featuring D-PRE studio-grade mic preamps, one-knob compressors, and onboard SPX digital effects for conferences and small bands.',
      specs: ['16 Channels (10 Mic / 16 Line Inputs)', 'Built-In SPX Digital Effects & 3-Band EQ', 'USB Audio Interface Connectivity'],
      img: YamahaMg16u,
    },
    {
      id: 'mix-s02',
      title: 'XR18 Rack Digital Mixer',
      category: 'Mixing Systems (Small Format)',
      priceNumeric: 5000,
      price: 'Ksh. 5,000 / day',
      desc: '18-input stage-box digital mixer with Midas-designed preamps and integrated Wi-Fi module for wireless iPad/tablet mixing anywhere in the venue.',
      specs: ['16 Midas Programmable Mic Preamps + 2 Line', 'Built-In Tri-Mode Wi-Fi Router', '4 Stereo FX Engines & 6 Aux Buses'],
      img: BehringerXr18,
    },
    {
      id: 'mix-s03',
      title: 'A&H SQ5 Digital Mixer',
      category: 'Mixing Systems (Small Format)',
      priceNumeric: 15000,
      price: 'Ksh. 15,000 / day',
      desc: '96kHz XCVI FPGA 48-channel compact digital console offering ultra-low 0.7ms latency, 17 motorized faders, and DEEP processing for touring and corporate AV.',
      specs: ['48 Input Channels | 96kHz Audio Core', '16+1 Motorized Faders & 7" Touchscreen', '12 Stereo Mix Buses + SLink Port'],
      img: AhSq5,
    },
    {
      id: 'mix-s04',
      title: 'A&H AR2412 Stage Box',
      category: 'Mixing Systems (Small Format)',
      priceNumeric: 5500,
      price: 'Ksh. 5,500 / day',
      desc: '24-in / 12-out remote digital stage box connecting via a single Cat5 dSNAKE cable up to 100m away to eliminate bulky analogue multicore snakes.',
      specs: ['24 XLR Mic Preamps + 12 XLR Line Outs', 'Single Cat5 EtherCON Connection (up to 100m)', 'Compatible with Allen & Heath SQ & Qu Consoles'],
      img: AhAr2412,
    },

    // MIXING SYSTEMS (LARGE FORMAT)
    {
      id: 'mix-l01',
      title: 'Yamaha CL5 Digital Mixer',
      category: 'Mixing Systems (Large Format)',
      priceNumeric: 60000,
      price: 'Ksh. 60,000 / day',
      desc: 'Industry-standard 72-mono + 8-stereo channel touring digital console with Centralogic interface, Rupert Neve Designs Portico processing, and Dante networking.',
      specs: ['72 Mono + 8 Stereo Input Channels', '34 Motorized Faders (16+8+8+2 Layout)', 'Dual Dante Ports & Premium Virtual Rack FX'],
      img: YamahaCl5,
    },
    {
      id: 'mix-l02',
      title: 'A&H SQ7 Digital Mixer',
      category: 'Mixing Systems (Large Format)',
      priceNumeric: 25000,
      price: 'Ksh. 25,000 / day',
      desc: 'Flagship 33-fader 96kHz digital mixing desk delivering 48 input channels, 32 local mic preamps, and full hands-on control for large live concerts and broadcasts.',
      specs: ['48 Input Channels | 32 Local XLR Preamps', '32+1 Motorized Faders Across 6 Layers', '96kHz FPGA Engine & SLink I/O Expansion'],
      img: AhSq7,
    },
    {
      id: 'mix-l03',
      title: 'Yamaha CL5 RIO3224-D2',
      category: 'Mixing Systems (Large Format)',
      priceNumeric: 20000,
      price: 'Ksh. 20,000 / day',
      desc: 'High-performance 32-input / 16-analog + 8-digital output Dante stage box with dual redundant power supplies and 96kHz audio fidelity for Yamaha CL/QL consoles.',
      specs: ['32 XLR Mic Preamps + 16 XLR Outs + 4 AES/EBU', 'Redundant Primary/Secondary Dante EtherCON', 'Dual Redundant Power Supplies & Local OLED'],
      img: YamahaRio3224,
    },

    // WIRELESS SYSTEMS
    {
      id: 'wl-01',
      title: 'Shure RF Antennae Distribution',
      category: 'Wireless Systems',
      priceNumeric: 5000,
      price: 'Ksh. 5,000 / day',
      desc: 'UHF antenna distribution system splitting one pair of directional paddle antennas across multiple wireless receivers to eliminate dropouts and RF interference.',
      specs: ['Splits 1 Antenna Pair to Multiple Receivers', 'DC Power Distribution for Rack Receivers', 'Prevents Multi-Mic RF Comb-Filtering'],
      img: ShureRfDist,
    },
    {
      id: 'wl-02',
      title: 'Shure BLX/Handheld SM 58 Mic',
      category: 'Wireless Systems',
      priceNumeric: 3000,
      price: 'Ksh. 3,000 / day',
      desc: 'Reliable plug-and-play wireless handheld microphone featuring the legendary SM58 vocal capsule and QuickScan frequency selection for speeches, MCs, and vocalists.',
      specs: ['Industry-Standard SM58 Dynamic Capsule', 'One-Touch QuickScan Frequency Selection', 'Up to 90m (300 ft) Line-of-Sight Range'],
      img: ShureBlxSm58,
    },
    {
      id: 'wl-03',
      title: 'Shure SLXD/Handheld SM58 Mic',
      category: 'Wireless Systems',
      priceNumeric: 5000,
      price: 'Ksh. 5,000 / day',
      desc: '24-bit digital wireless handheld system delivering transparent studio-grade audio, rock-solid RF stability, and wide tuning bandwidth for demanding live stages.',
      specs: ['24-Bit Digital Audio (>118 dB Dynamic Range)', 'Interchangeable SM58 Cardioid Capsule', 'Predictive Switching Diversity & IR Sync'],
      img: ShureSlxdSm58,
    },
    {
      id: 'wl-04',
      title: 'Sennheiser G3 In Ear',
      category: 'Wireless Systems',
      priceNumeric: 5000,
      price: 'Ksh. 5,000 / day',
      desc: 'Professional wireless stereo in-ear monitoring transmitter and bodypack receiver system giving vocalists and band members crystal-clear personal mixes anywhere on stage.',
      specs: ['Stereo / Focus Mode Wireless Transmission', 'Adaptive-Diversity Bodypack Receiver', '42 MHz Switching Bandwidth & High RF Power'],
      img: SennheiserG3Iem,
    },

    // MICS & ACCESSORIES
    {
      id: 'mic-01',
      title: 'Shure 7pc Drumkit Mic Set',
      category: 'Mics & Accessories',
      priceNumeric: 4000,
      price: 'Ksh. 4,000 / day',
      desc: 'Complete 7-microphone drum miking package with Beta 52A kick mic, SM57 snare/tom mics, overhead condensers, and drum rim mounts in a rugged flight case.',
      specs: ['1x Kick Mic + 4x Snare/Tom Mics + 2x Overheads', 'Includes Drum Rim Clips & Stand Adapters', 'Tour-Grade Hard Carrying Case'],
      img: ShureDrumKit,
    },
    {
      id: 'mic-02',
      title: 'Shure SM58 Wired Mic',
      category: 'Mics & Accessories',
      priceNumeric: 800,
      price: 'Ksh. 800 / day',
      desc: 'The world-standard cardioid dynamic vocal microphone tuned to accentuate warm, clear lead and backup vocals while isolating background stage noise.',
      specs: ['Cardioid Dynamic Pickup Pattern', 'Built-In Spherical Wind & Pop Filter', 'Pneumatic Shock-Mount & Steel Mesh Grille'],
      img: ShureSm58Wired,
    },
    {
      id: 'mic-03',
      title: 'Passive DI Boxes',
      category: 'Mics & Accessories',
      priceNumeric: 1000,
      price: 'Ksh. 1,000 / day',
      desc: 'Transformer-isolated passive direct injection box converting high-impedance instrument signals (guitars, basses, keyboards) into balanced low-impedance XLR feeds.',
      specs: ['1/4" High-Z Input & Thru + Balanced XLR Out', 'Ground-Lift Switch to Eliminate Hum', '0dB / -20dB / -40dB Attenuation Pad'],
      img: PassiveDi,
    },
    {
      id: 'mic-04',
      title: '24 Channel Snake Cable',
      category: 'Mics & Accessories',
      priceNumeric: 6000,
      price: 'Ksh. 6,000 / day',
      desc: 'Heavy-duty analogue stage multicore snake routing 20 XLR mic channels and 4 XLR returns cleanly between the stage box and front-of-house mixing console.',
      specs: ['24 Total Channels (20 Sends + 4 Returns)', 'Heavy-Gauge Shielded Twisted-Pair Core', 'Numbered Stage Box & Strain-Relief Fanout'],
      img: Snake24Ch,
    },

    // BACKLINE
    {
      id: 'bk-01',
      title: 'Yamaha Motif XF8',
      category: 'Backline',
      priceNumeric: 12000,
      price: 'Ksh. 12,000 / day',
      desc: '88-key flagship music production synthesizer workstation featuring Yamaha Balanced Hammer Action weighted keys and studio-grade acoustic piano, organ, and synth voices.',
      specs: ['88-Key Balanced Hammer Effect Keyboard', '741 MB Wave ROM + 1,664 Instrument Voices', 'Includes Heavy-Duty X/Z Stand & Sustain Pedal'],
      img: YamahaMotifXf8,
    },
    {
      id: 'bk-02',
      title: 'Bass/Electric Guitar',
      category: 'Backline',
      priceNumeric: 5000,
      price: 'Ksh. 5,000 / day',
      desc: 'Stage-ready 4/5-string electric bass or 6-string electric guitar set up with fresh strings, tuned intonation, strap, and instrument patch cable for live sessions.',
      specs: ['Choice of Electric Bass or Electric Guitar', 'Fresh Strings & Low-Action Stage Setup', 'Includes Guitar Stand, Strap & 1/4" Cable'],
      img: BassElectricGuitar,
    },
    {
      id: 'bk-03',
      title: 'Guitar Combos',
      category: 'Backline',
      priceNumeric: 7500,
      price: 'Ksh. 7,500 / day',
      desc: 'High-headroom professional guitar and bass combo amplifiers delivering rich clean tones, organic overdrive, and reliable stage projection for live bands.',
      specs: ['Stage-Grade Clean & Overdrive Channels', 'Built-In Reverb & Tone-Shaping EQ', 'Line/DI Output for Direct PA Routing'],
      img: GuitarCombos,
    },
    {
      id: 'bk-04',
      title: 'Yamaha Stage Custom Drumkit',
      category: 'Backline',
      priceNumeric: 7000,
      price: 'Ksh. 7,000 / day',
      desc: '100% birch shell 5-piece acoustic drum kit renowned for warm resonance and crisp attack, supplied complete with cymbals, hardware stands, kick pedal, and throne.',
      specs: ['100% All-Birch 5-Piece Shell Pack', 'Includes Hi-Hat, Crash & Ride Cymbals', 'Heavy-Duty Hardware, Kick Pedal & Throne'],
      img: YamahaStageCustom,
    },

    // STAGE LIGHTS
    {
      id: 'lt-01',
      title: 'LED Parcans',
      category: 'Stage Lights',
      priceNumeric: 1000,
      price: 'Ksh. 1,000 / day',
      desc: 'High-brightness RGBWA+UV LED wash fixtures ideal for vibrant stage color washes, architectural wall uplighting, and wedding/gala ambiance.',
      specs: ['RGBWA+UV Full-Spectrum Color Mixing', 'DMX-512, Sound-Active & Master/Slave Modes', 'Dual Yoke Bracket for Floor or Truss Mount'],
      img: LedParcans,
    },
    {
      id: 'lt-02',
      title: 'Moving Heads',
      category: 'Stage Lights',
      priceNumeric: 8500,
      price: 'Ksh. 8,500 / day',
      desc: 'High-intensity pan-and-tilt beam/spot/wash moving head fixtures featuring rotating gobos, prisms, and razor-sharp aerial beams for dynamic concert shows.',
      specs: ['540° Pan / 270° Tilt High-Speed Motors', 'Gobo Wheel, Rotating Prism & Strobe FX', 'DMX-512 Control with Omega Truss Clamps'],
      img: MovingHeads,
    },
    {
      id: 'lt-03',
      title: 'Fresnel Lights',
      category: 'Stage Lights',
      priceNumeric: 6000,
      price: 'Ksh. 6,000 / day',
      desc: 'Soft-edged warm/daylight stage wash lights equipped with adjustable beam zoom and barn doors for natural skin-tone key lighting on stages and video shoots.',
      specs: ['Smooth Adjustable Spot-to-Flood Zoom', '4-Leaf Barn Doors for Spill Control', 'High-CRI Output for Broadcast & Photography'],
      img: FresnelLights,
    },
    {
      id: 'lt-04',
      title: 'Profile Lights',
      category: 'Stage Lights',
      priceNumeric: 6000,
      price: 'Ksh. 6,000 / day',
      desc: 'Precision ellipsoidal spotlight fixtures with four framing shutters and crisp focus optics for highlighting keynote podiums, performers, and custom gobos.',
      specs: ['4-Blade Framing Shutters for Beam Shaping', 'Crisp Optical Focus & Gobo Slot', 'Ideal for Podiums, Theater & Runway Spotlights'],
      img: ProfileLights,
    },

    // STAGE EFFECTS
    {
      id: 'fx-01',
      title: '3D Laser Machine',
      category: 'Stage Effects',
      priceNumeric: 15000,
      price: 'Ksh. 15,000 / day',
      desc: 'Full-color RGB high-speed galvo laser projector capable of rendering 3D aerial beam tunnels, animated graphics, and synchronized light shows for concerts and clubs.',
      specs: ['Full-Color RGB Laser Diodes', 'High-Speed Optical Scanner System', 'ILDA & DMX-512 Programmable Control'],
      img: Laser3d,
    },
    {
      id: 'fx-02',
      title: 'Heavy Fog Machine',
      category: 'Stage Effects',
      priceNumeric: 8000,
      price: 'Ksh. 8,000 / day',
      desc: 'Low-lying ground fog generator producing dense, knee-high clouds that hug the stage floor without rising—perfect for wedding first dances and dramatic entrances.',
      specs: ['Low-Lying Ground-Hugging Cloud Effect', 'Dissipates Cleanly Without Smoke Alarms', 'DMX & Remote Timer Control Included'],
      img: HeavyFog,
    },
    {
      id: 'fx-03',
      title: 'Smoke Machine',
      category: 'Stage Effects',
      priceNumeric: 6000,
      price: 'Ksh. 6,000 / day',
      desc: 'High-output atmospheric smoke/haze generator designed to enhance moving head beams and laser visibility across indoor and outdoor stages.',
      specs: ['High-Volume Continuous Mist/Smoke Output', 'Enhances Lighting Beams & Laser Projection', 'Wired Remote & DMX-512 Interface'],
      img: SmokeMachine,
    },
    {
      id: 'fx-04',
      title: 'Avolites Lighting Console',
      category: 'Stage Effects',
      priceNumeric: 10000,
      price: 'Ksh. 10,000 / day',
      desc: 'Professional Titan-powered live lighting desk providing tactile playback faders, attribute encoders, and multi-universe DMX control for synchronized stage lighting.',
      specs: ['Avolites Titan Operating System', 'Multi-Universe DMX-512 Outputs', 'Tactile Playback Faders & Pixel-Mapping FX'],
      img: AvolitesConsole,
    },

    // LED PANELS & ACCESSORIES
    {
      id: 'led-01',
      title: 'P2.9 0.52m x 0.52m',
      category: 'LED Panels & Accessories',
      priceNumeric: 3000,
      price: 'Ksh. 3,000 / panel',
      desc: 'Ultra-fine 2.9mm pixel-pitch indoor modular LED cabinet (0.52m x 0.52m) delivering razor-sharp video playback, high refresh rates, and seamless bezel-free walls.',
      specs: ['2.9mm Fine Pixel Pitch | 0.52m x 0.52m', 'High Refresh Rate (3840Hz) Camera-Safe', 'Die-Cast Aluminum Fast-Lock Cabinets'],
      img: LedPanelP29,
    },
    {
      id: 'led-02',
      title: 'Interactive LED Dance Floor 5m x 5m',
      category: 'LED Panels & Accessories',
      priceNumeric: 55000,
      price: 'Ksh. 55,000 / set',
      desc: 'Complete 5m x 5m weight-bearing tempered-glass LED dance floor with pressure-sensitive interactive animations that react in real time to every footstep.',
      specs: ['Full 5m x 5m Modular Floor Coverage', 'Real-Time Footstep Motion Sensors', 'High Load-Bearing Tempered Glass Surface'],
      img: LedDanceFloor,
    },
    {
      id: 'led-03',
      title: 'LED Processor',
      category: 'LED Panels & Accessories',
      priceNumeric: 5000,
      price: 'Ksh. 5,000 / day',
      desc: 'Dedicated video sending and scaling controller that maps HDMI/DVI/SDI video feeds accurately to custom LED wall resolutions and adjusts brightness and color.',
      specs: ['Custom Resolution Scaling & Pixel Mapping', 'Multi-Port Gigabit Ethernet LED Outputs', 'Real-Time Brightness & Gamma Calibration'],
      img: LedProcessor,
    },
    {
      id: 'led-04',
      title: 'Video Switcher',
      category: 'LED Panels & Accessories',
      priceNumeric: 8000,
      price: 'Ksh. 8,000 / day',
      desc: 'Multi-channel live video production switcher allowing seamless transitions, picture-in-picture, and instant switching between cameras, laptops, and media servers.',
      specs: ['Multi-Input HDMI/SDI Seamless Switching', 'Picture-in-Picture (PiP) & Transition FX', 'Program & Multi-View Preview Outputs'],
      img: VideoSwitcher,
    },

    // STAGE & TRUSS
    {
      id: 'stg-01',
      title: '1.2m x 1.2m Ordinary Board',
      category: 'Stage & Truss',
      priceNumeric: 1500,
      price: 'Ksh. 1,500 / board',
      desc: 'Heavy-duty 1.2m x 1.2m modular stage deck with non-slip plywood surface and adjustable aluminum legs, configurable into custom stage sizes and heights.',
      specs: ['1.2m x 1.2m Modular Interlocking Deck', 'Non-Slip Weather-Resistant Surface', 'Adjustable Leg Heights & Safety Skirting'],
      img: StageBoardOrdinary,
    },
    {
      id: 'stg-02',
      title: '1.2m x 1.2m Glass Board',
      category: 'Stage & Truss',
      priceNumeric: 2000,
      price: 'Ksh. 2,000 / board',
      desc: 'Luxury 1.2m x 1.2m tempered acrylic/glass modular stage platform designed for illuminated runways, VIP catwalks, pool covers, and high-end gala stages.',
      specs: ['1.2m x 1.2m High-Strength Clear Tempered Deck', 'Supports Under-Stage LED Uplighting', 'Reinforced Aluminum Frame & Leveling Legs'],
      img: StageBoardGlass,
    },
    {
      id: 'stg-03',
      title: 'Aluminum Truss (200mm x 200mm)',
      category: 'Stage & Truss',
      priceNumeric: 2000,
      price: 'Ksh. 2,000 / section',
      desc: 'Lightweight 200mm x 200mm box-section aluminum trussing engineered for lighting goalposts, banner frames, exhibition booths, and stage rigging.',
      specs: ['200mm x 200mm Square Box Profile', 'High-Grade Structural Aluminum Alloy', 'Spigot/Bolt Couplers for Fast Assembly'],
      img: AluminumTruss,
    },
    {
      id: 'stg-04',
      title: 'Crowd Barrier (2m x 1.025m)',
      category: 'Stage & Truss',
      priceNumeric: 1000,
      price: 'Ksh. 1,000 / unit',
      desc: 'Interlocking galvanized steel crowd-control barricade (2m wide x 1.025m high) for front-of-stage security, VIP perimeter fencing, and queue management.',
      specs: ['Dimensions: 2.0m (W) x 1.025m (H)', 'Interlocking Hook-and-Eye Side Connectors', 'Heavy-Duty Galvanized Steel with Flat Feet'],
      img: CrowdBarrier,
    },

    // GENERATORS
    {
      id: 'gen-01',
      title: '22kVA Generator (Without Fuel)',
      category: 'Generators',
      priceNumeric: 35000,
      price: 'Ksh. 35,000 / day',
      desc: 'Sound-attenuated 22kVA three-phase diesel generator delivering stable AVR-regulated power for small-to-medium PA systems, lighting rigs, and outdoor events.',
      specs: ['22kVA Prime Power | 3-Phase & Single-Phase', 'Silent Weatherproof Canopy & AVR Voltage Control', 'Dry Hire (Supplied Without Fuel)'],
      img: Generator22kva,
    },
    {
      id: 'gen-02',
      title: '50kVA Generator (Without Fuel)',
      category: 'Generators',
      priceNumeric: 60000,
      price: 'Ksh. 60,000 / day',
      desc: 'Super-silent 50kVA industrial diesel generator built to run full concert sound systems, intelligent stage lighting, and LED screens without voltage drops.',
      specs: ['50kVA Continuous Output | 415V/240V', 'Low-Noise Acoustic Enclosure & Digital Panel', 'Dry Hire (Supplied Without Fuel)'],
      img: Generator50kva,
    },
    {
      id: 'gen-03',
      title: '100kVA Generator (Without Fuel)',
      category: 'Generators',
      priceNumeric: 80000,
      price: 'Ksh. 80,000 / day',
      desc: 'High-capacity 100kVA silenced diesel powerhouse engineered for major festivals, large-scale LED walls, multi-stage rigs, and full event site power.',
      specs: ['100kVA Heavy-Duty Output | 3-Phase', 'Automatic Voltage Regulation (AVR) for Sensitive AV', 'Dry Hire (Supplied Without Fuel)'],
      img: Generator100kva,
    },

    // CABLES & ACCESSORIES
    {
      id: 'cab-01',
      title: 'XLR to XLR Signal Cable 10m',
      category: 'Cables & Accessories',
      priceNumeric: 100,
      price: 'Ksh. 100 / day',
      desc: '10-meter balanced 3-pin XLR male-to-female microphone and line-level audio cable with heavy-duty shielding for noise-free stage signal transmission.',
      specs: ['10m Length | 3-Pin Male to Female XLR', 'Oxygen-Free Copper & Braided Shielding', 'Flexible Tour-Grade PVC Jacket'],
      img: XlrCable10m,
    },
    {
      id: 'cab-02',
      title: '10m 2.5mm Power Cable',
      category: 'Cables & Accessories',
      priceNumeric: 150,
      price: 'Ksh. 150 / day',
      desc: 'Heavy-duty 10-meter 3-core 2.5mm² extension power lead built to safely supply mains electricity to active speakers, amplifiers, and stage lighting.',
      specs: ['10m Length | 3-Core 2.5mm² Heavy-Duty', 'High Current Capacity for Pro AV Gear', 'Abrasion-Resistant Outdoor Insulation'],
      img: PowerCable10m,
    },
    {
      id: 'cab-03',
      title: '1m Rubber Cable Ramp',
      category: 'Cables & Accessories',
      priceNumeric: 1000,
      price: 'Ksh. 1,000 / day',
      desc: '1-meter interlocking heavy-duty rubber cable protector channel with high-visibility yellow hinged lid to shield power and audio cables from foot and vehicle traffic.',
      specs: ['1m Modular Length | Interlocking Ends', 'Multi-Channel Conduit with Hinged Lid', 'High-Visibility Anti-Slip Safety Cover'],
      img: CableRamp1m,
    },
    {
      id: 'cab-04',
      title: '63Amp 8Way Power DB',
      category: 'Cables & Accessories',
      priceNumeric: 6000,
      price: 'Ksh. 6,000 / day',
      desc: '63-Amp three-phase power distribution box splitting main generator feeds into 8 protected single-phase circuits with individual MCB/RCD breakers for safe AV power.',
      specs: ['63A 3-Phase CEE Input to 8 Protected Ways', 'Individual MCB & RCD Earth-Leakage Protection', 'Rack/Flight-Case Housed with Phase Indicators'],
      img: PowerDb63a,
    },
  ];

  // Navigation groups organise the existing inventory categories without changing
  // any product category values or the filtering behaviour.
  const categoryGroups = [
    {
      name: 'Audio',
      categories: [
        'P.A. System & Accessories',
        'Sub Woofers',
        'Monitoring System',
        'Mixing Systems (Small Format)',
        'Mixing Systems (Large Format)',
        'Wireless Systems',
        'Mics & Accessories',
        'Backline',
      ],
    },
    { name: 'Lighting', categories: ['Stage Lights', 'Stage Effects'] },
    { name: 'Visual', categories: ['LED Panels & Accessories'] },
    { name: 'Staging', categories: ['Stage & Truss'] },
    { name: 'Power', categories: ['Generators'] },
    { name: 'Accessories', categories: ['Cables & Accessories'] },
  ];

  const activeCategoryGroup =
    categoryGroups.find((group) => group.categories.includes(selectedCategory))?.name ||
    'Audio';

  const filteredInventory = inventory.filter((item) => {
    const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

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

  {/* 1. COMPACT EDITORIAL HEADER */}
  <section className="border-b border-white/10 bg-[#0F2A2A]">
    <div
      className="mx-auto flex max-w-[1440px] flex-col justify-between gap-6 px-4 py-8 sm:px-6 md:px-10 md:py-14 lg:flex-row lg:items-end"
      data-aos="fade-down"
    >
      <div>
        <span className="mb-2 block text-[10px] font-semibold tracking-[0.18em] text-[#F5D033] uppercase md:text-xs">
          Staxx-HyperKids Inventory
        </span>
        <h1 className="font-display-condensed text-4xl font-normal leading-[0.94] text-white sm:text-6xl lg:text-[4.75rem]">
          Equipment &amp; <span className="text-white/60">Supplies</span>
        </h1>
      </div>

      <p className="max-w-md border-l-2 border-[#F5D033] pl-4 text-xs leading-relaxed text-[#C7C3C9] sm:text-sm">
        RCF line arrays, digital mixers, wireless systems, stage lighting, LED
        walls, trussing, and standby generators across six Kenyan counties.
      </p>
    </div>
  </section>

  {/* 2. SEARCH & CATEGORY NAVIGATION */}
  <section className="iu top-16 z-30 border-b border-white/15 bg-[#141016]/95 backdrop-blur-md md:top-20">
    <div
      className="mx-auto flex max-w-[1440px] flex-col gap-3 px-4 py-4 sm:px-6 md:gap-4 md:px-10 md:py-5"
      data-aos="fade-up"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0 w-full sm:max-w-md">
          <label htmlFor="equipment-search" className="sr-only">Search equipment</label>
          <input
            id="equipment-search"
            type="search"
            placeholder="Search RCF, Yamaha, Shure, LED, generator..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full border border-white/15 bg-[#1C1720] px-3.5 py-3 text-xs tracking-[0.04em] text-white placeholder-[#7C7780] focus:border-[#F5D033] focus:outline-none md:px-4"
          />
        </div>

        <div className="flex items-center justify-between gap-3 sm:justify-end">
          <span className="text-[10px] tracking-[0.12em] text-[#9E9A9F] uppercase sm:text-xs">
            Showing <span className="font-semibold text-white">{filteredInventory.length}</span> of {inventory.length} items
          </span>
          {(selectedCategory !== 'All' || searchQuery) && (
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="shrink-0 cursor-pointer text-[10px] font-semibold tracking-[0.12em] text-[#F5D033] uppercase underline underline-offset-4 transition-colors hover:text-white"
            >
              Clear filters
            </button>
          )}
        </div>
      </div>

      {/* Primary navigation: broad equipment families */}
      <nav aria-label="Equipment categories" className="-mx-4 border-y border-white/10 px-4 sm:mx-0 sm:border-0 sm:px-0">
        <div className="flex gap-2 overflow-x-auto py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <button
            type="button"
            onClick={() => setSelectedCategory('All')}
            aria-pressed={selectedCategory === 'All'}
            className={`shrink-0 cursor-pointer border px-4 py-2.5 text-[10px] font-bold tracking-[0.13em] uppercase transition-colors sm:text-xs ${
              selectedCategory === 'All'
                ? 'border-[#F5D033] bg-[#F5D033] text-[#0D0A0E]'
                : 'border-white/15 bg-[#1C1720] text-[#C7C3C9] hover:border-white/50 hover:text-white'
            }`}
          >
            All equipment
            <span className="ml-2 opacity-70">{inventory.length}</span>
          </button>

          {categoryGroups.map((group) => {
            const isActive = activeCategoryGroup === group.name && selectedCategory !== 'All';
            const groupCount = inventory.filter((item) => group.categories.includes(item.category)).length;

            return (
              <button
                key={group.name}
                type="button"
                onClick={() => setSelectedCategory(group.categories[0])}
                aria-pressed={isActive}
                className={`shrink-0 cursor-pointer border px-4 py-2.5 text-[10px] font-bold tracking-[0.13em] uppercase transition-colors sm:text-xs ${
                  isActive
                    ? 'border-[#F5D033] bg-[#F5D033] text-[#0D0A0E]'
                    : 'border-white/15 bg-[#1C1720] text-[#C7C3C9] hover:border-white/50 hover:text-white'
                }`}
              >
                {group.name}
                <span className="ml-2 opacity-70">{groupCount}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Secondary navigation: categories within the selected equipment family */}
      {selectedCategory !== 'All' && (
        <div className="flex flex-col gap-2" aria-label={`${activeCategoryGroup} subcategories`}>
          <div className="flex items-center gap-2">
            <span className="shrink-0 text-[9px] font-semibold tracking-[0.16em] text-[#F5D033] uppercase">
              {activeCategoryGroup}
            </span>
            <span className="h-px flex-1 bg-white/10" />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {categoryGroups
              .find((group) => group.name === activeCategoryGroup)
              ?.categories.map((cat) => {
                const isSelected = selectedCategory === cat;
                const categoryCount = inventory.filter((item) => item.category === cat).length;

                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    aria-pressed={isSelected}
                    className={`shrink-0 cursor-pointer border px-3 py-2 text-[9px] font-semibold tracking-[0.08em] uppercase transition-colors sm:text-[10px] ${
                      isSelected
                        ? 'border-[#F5D033]/70 bg-[#F5D033]/10 text-[#F5D033]'
                        : 'border-white/10 bg-transparent text-[#9E9A9F] hover:border-white/35 hover:text-white'
                    }`}
                  >
                    {cat}
                    <span className="ml-1.5 opacity-60">{categoryCount}</span>
                  </button>
                );
              })}
          </div>
        </div>
      )}

      {selectedCategory === 'All' && (
        <p className="text-[10px] tracking-[0.08em] text-[#9E9A9F]">
          Browse by equipment type. Choose a category to narrow the inventory.
        </p>
      )}
    </div>
  </section>

  {/* 3. PRODUCT CATALOG GRID (2 cards per row on mobile, 3 on desktop) */}
  <section className="border-b border-white/10 bg-[#0F2A2A]">
    <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 md:px-10 md:py-16">
      <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 lg:gap-8">
        {filteredInventory.map((item, index) => (
          <a
            key={item.id}
            href="/event-equipment/sample-product"
            onClick={(e) => handleSelectProduct(e, item)}
            className="group flex flex-col justify-between overflow-hidden border border-white/15 bg-[#141016] no-underline transition-all duration-200 hover:border-[#F5D033]/70"
            data-aos="fade-up"
            data-aos-delay={(index % 3) * 80}
          >
            <div>
              {/* Image Frame */}
              <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-white/10 bg-[#1B171E]">
                <img
                  src={item.img}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                />
                <span className="absolute top-2 right-2 bg-[#0D0A0E]/90 px-2 py-0.5 text-[9px] font-semibold tracking-[0.1em] text-[#F5D033] uppercase sm:top-3 sm:right-3 sm:px-2.5 sm:py-1 sm:text-[10px]">
                  {item.price}
                </span>
              </div>

              {/* Content Body */}
              <div className="p-3 sm:p-5 md:p-7">
                <span className="mb-1 block truncate text-[9px] font-bold tracking-[0.14em] text-[#F5D033] uppercase sm:text-[10px]">
                  {item.category}
                </span>

                <h2 className="font-display-condensed mb-1.5 line-clamp-2 text-base font-normal leading-tight tracking-wide text-white transition-colors duration-200 group-hover:text-[#F5D033] sm:mb-2.5 sm:text-2xl md:text-3xl">
                  {item.title}
                </h2>

                <p className="mb-3 line-clamp-2 text-[11px] leading-snug text-[#C7C3C9] sm:mb-5 sm:line-clamp-3 sm:text-sm sm:leading-relaxed">
                  {item.desc}
                </p>

                <ul className="hidden space-y-1.5 border-t border-white/10 pt-3.5 text-xs text-[#D1CDD3] sm:block">
                  {item.specs.slice(0, 3).map((spec, sIdx) => (
                    <li key={sIdx} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 shrink-0 bg-[#F5D033]" />
                      <span className="truncate">{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Card Footer Trigger */}
            <div className="flex items-center justify-between border-t border-white/10 bg-[#18141B] px-3 py-2.5 sm:px-5 sm:py-3.5 md:px-7 md:py-4">
              <span className="truncate text-[9px] font-semibold tracking-[0.12em] text-white uppercase transition-colors group-hover:text-[#F5D033] sm:text-xs">
                Specs &amp; Book
              </span>
              <span className="flex h-5 w-5 shrink-0 items-center justify-center bg-white text-[10px] text-[#0D0A0E] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:bg-[#F5D033] sm:h-7 sm:w-7 sm:text-xs">
                &rarr;
              </span>
            </div>
          </a>
        ))}
      </div>

      {filteredInventory.length === 0 && (
        <div className="border border-white/15 bg-[#141016] px-4 py-14 text-center md:py-20">
          <p className="text-sm text-[#C7C3C9] md:text-base">
            No equipment found matching &ldquo;{searchQuery}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
            }}
            className="mt-5 inline-flex cursor-pointer items-center gap-3 bg-white py-2.5 pr-2.5 pl-5 text-xs font-bold tracking-[0.14em] text-[#0D0A0E] uppercase transition-transform duration-200 hover:scale-[1.02] hover:bg-[#F5D033]"
          >
            <span>Reset Filters</span>
            <span className="flex h-6 w-6 items-center justify-center bg-[#0F2A2A] text-xs text-white">
              &rarr;
            </span>
          </button>
        </div>
      )}
    </div>
  </section>

  {/* 4. BOTTOM CTA */}
  <section className="bg-[#0F2A2A] px-4 py-10 sm:px-6 md:px-10 md:py-20">
    <div
      className="mx-auto flex max-w-[1440px] flex-col justify-between gap-8 bg-[#EDEDED] px-6 py-10 text-[#0D0A0E] sm:px-8 md:px-14 md:py-16 lg:flex-row lg:items-end"
      data-aos="fade-up"
    >
      <div className="max-w-2xl">
        <h2 className="font-display-condensed mb-4 text-3xl font-normal leading-[0.96] text-[#0D0A0E] sm:text-4xl md:text-6xl">
          Need a Custom Technical Setup or Multiple Equipment Bundles?
        </h2>
        <p className="text-xs leading-relaxed text-[#0D0A0E]/80 md:text-base">
          Speak directly with our AV engineers and logistics coordinators at
          Commerce House, Nairobi. We provide full delivery, professional setup,
          and standby technicians across six Kenyan counties.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3 sm:gap-4">
        <a
          href="/request-event-quote"
          onClick={(e) => handleLinkClick(e, '/request-event-quote')}
          className="group inline-flex items-center gap-3 bg-[#0F2A2A] py-2.5 pr-2.5 pl-5 text-[10px] font-semibold tracking-[0.14em] text-white uppercase no-underline transition-transform duration-200 hover:scale-[1.02] md:text-xs"
        >
          <span>Get a Setup Quote</span>
          <span className="flex h-6 w-6 items-center justify-center bg-white text-xs text-[#0D0A0E] md:h-7 md:w-7">
            &rarr;
          </span>
        </a>
        <a
          href="/contact"
          onClick={(e) => handleLinkClick(e, '/contact')}
          className="group inline-flex items-center gap-3 border border-[#0D0A0E]/30 bg-white py-2.5 pr-2.5 pl-5 text-[10px] font-semibold tracking-[0.14em] text-[#0D0A0E] uppercase no-underline transition-colors duration-200 hover:border-[#0D0A0E] md:text-xs"
        >
          <span>Contact a Technician</span>
          <span className="flex h-6 w-6 items-center justify-center bg-[#0F2A2A] text-xs text-white md:h-7 md:w-7">
            &rarr;
          </span>
        </a>
      </div>
    </div>
  </section>
</div>
  );
}