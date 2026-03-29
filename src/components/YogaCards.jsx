import React from 'react'

import heathaYogaImg      from '../assets/images/hetha-yoga.png'
import vinyasaFlowImg     from '../assets/images/vinyasa-flow.png'
import yinYogaImg         from '../assets/images/yin-yoga.png'
import meditationImg      from '../assets/images/meditation.png'
import powerYogaImg       from '../assets/images/power-yoga.png'
import restorativeYogaImg from '../assets/images/restorative-yoga.png'

// ── 3-Leaf SVG ───────────────────────────────────────
const ThreeLeafSVG = () => (
  <svg width="54" height="68" viewBox="0 0 72 90" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ display: 'block' }}>
    <path d="M34 14 C20 10 8 20 10 38 C12 55 30 70 36 82" fill="#3aaa6e" fillOpacity="0.22" />
    <path d="M36 82 C36 82 8 62 10 38 C12 20 22 10 34 14" stroke="#3aaa6e" strokeWidth="2" strokeLinecap="round" fill="none" />
    <path d="M38 14 C50 8 60 18 62 36 C64 54 46 70 36 82" fill="#e9a84c" fillOpacity="0.22" />
    <path d="M36 82 C36 82 64 60 62 36 C60 18 50 8 38 14" stroke="#e9a84c" strokeWidth="2" strokeLinecap="round" fill="none" />
    <line x1="36" y1="13" x2="36" y2="82" stroke="#3aaa6e" strokeWidth="1.6" strokeLinecap="round" />
    <circle cx="36" cy="11" r="4" fill="#3aaa6e" />
    <circle cx="36" cy="11" r="2" fill="#ffffff" />
  </svg>
)

  //
const ThreeLines = () => (
  <svg width="30" height="44" viewBox="0 0 36 52" fill="none">
    <line x1="18" y1="2" x2="18" y2="22" stroke="#3aaa6e" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="10" y1="8" x2="10" y2="32" stroke="#e9a84c" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="26" y1="6" x2="26" y2="28" stroke="#3aaa6e" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
)

// ── Button 
const ReadMoreBtn = ({ featured }) => (
  <button className={`
    inline-flex items-center gap-2 px-4 sm:px-5 py-[6px] sm:py-[7px] text-[11px] sm:text-[12px] font-semibold
    rounded-sm transition-all duration-300 cursor-pointer bg-[#216F25]
    ${featured
      ? 'bg-[#2e7d52] text-white hover:bg-[#256a45]'
      : 'bg-white border border-gray-700 text-gray-800 hover:bg-[#2e7d52] hover:text-white hover:border-[#2e7d52] bg-[#216F25] '}
  `}>
    Read More <i className="fa-solid fa-arrow-right-long pl-[10px] "></i>
  </button>
)

// ── Class Card 
const ClassCard = ({ image, title, desc, featured, showDecor }) => (
  <div className="relative flex flex-col bg-white w-full flex-1">
    {showDecor && (
      <div className="absolute top-2 right-2 z-20 pointer-events-none">
        {/* <ThreeLines /> */}
      </div>
    )}
    <div className="w-full overflow-hidden rounded-tl-[20px] sm:rounded-tl-[24px] rounded-tr-[20px] sm:rounded-tr-[24px] h-[160px] sm:h-[180px] lg:h-[200px] shrink-0">
      <img
        src={image}
        alt={title}
        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
      />
    </div>
    <div className="flex flex-col items-center text-center px-3 sm:px-4 pt-3 sm:pt-4 pb-4 sm:pb-5 gap-[6px] sm:gap-[8px] flex-grow">
      <h3 className="font-bold text-gray-900 leading-snug text-[13px] sm:text-[14px]">{title}</h3>
      <p className="text-gray-500 text-[11px] sm:text-[12px] leading-[1.7] flex-grow">{desc}</p>
      <ReadMoreBtn featured={featured} />
    </div>
  </div>
)

// ── Main Section ──────────────────────────────────────
const YogaCards = () => (
  <section className="w-full bg-white overflow-hidden">
    <div className="py-10 sm:py-12 lg:py-14 px-4 sm:px-8 lg:px-16 xl:px-24">

  
      <div className="text-center mb-8 sm:mb-10 max-w-[620px] mx-auto">
        <p className="text-[13px] sm:text-[14px] lg:text-[30px] font-semibold text-[#3aaa6e] tracking-widest mb-2">
          Our Classes
        </p>
        <h2 className="font-bold text-gray-900 text-[22px] sm:text-[26px] lg:text-[clamp(22px,3vw,34px)] leading-tight mb-3">
          Find the Perfect Yoga Practice for You
        </h2>
        <p className="text-[12px] sm:text-[13px] lg:text-[14px] text-gray-500 leading-[1.8]">
          At Pranava, we offer a variety of yoga classes tailored to meet every
          need and experience level. Whether you seek strength, flexibility,
          stress-relief, or inner peace — we have a class for you.
        </p>
      </div>

      {/* Cards */}
      <div className="max-w-[1120px] mx-auto">

        {/* Row 1 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 mb-3 sm:mb-4">
          <ClassCard image={heathaYogaImg}  title="Hatha Yoga"    desc="Build strength, flexibility and balance through classic postures and breathing techniques." featured={true}  showDecor={true} />
          <ClassCard image={vinyasaFlowImg} title="Vinyasa Flow"  desc="Experience a dynamic and energizing flow where movement is perfectly linked with breath." featured={false} showDecor={false} />
          <ClassCard image={yinYogaImg}     title="Yin Yoga"      desc="Slow down and stretch deeply with long-held poses designed to release tension and promote relaxation." featured={false} showDecor={false} />
        </div>

        {/* Row 2 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          <ClassCard image={meditationImg}      title="Meditation"       desc="Cultivate inner stillness and clarity through guided meditation and mindfulness practices." featured={false} showDecor={false} />
          <ClassCard image={powerYogaImg}       title="Power Yoga"       desc="Challenge yourself with a vigorous, fitness-based approach to traditional yoga practices." featured={false} showDecor={false} />
          <ClassCard image={restorativeYogaImg} title="Restorative Yoga" desc="Relax, renew and heal with deeply supportive postures using props and gentle sequences." featured={false} showDecor={false} />
        </div>

      </div>
    </div>
  </section>
)

export default YogaCards;