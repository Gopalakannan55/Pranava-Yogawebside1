import React from 'react'
import meditationLady from '../assets/images/meditation-lady.png'
import trainersIcon from '../assets/images/trainers-icon.png'
import branchesIcon from '../assets/images/branches-icon.png'
import happyIcon from '../assets/images/happy-icon.png'
import classesIcon from '../assets/images/classes-icon.png'
import heartIcon from '../assets/images/heart-icon.png'

const MeditationSection = () => {
  return (
    <section className="w-full bg-white py-12 sm:py-16 lg:py-20 overflow-hidden">

      {/* ── Mobile / Tablet layout (< lg) ── */}
      <div className="lg:hidden flex flex-col items-center gap-8 px-4 sm:px-8">

        {/* Stats row */}
        <div className="flex flex-wrap justify-center gap-6 sm:gap-10 w-full">
          <div className="flex flex-col items-center gap-2">
            <img src={trainersIcon} alt="Trainers" className="w-10 h-10 object-contain" />
            <h3 className="text-[#1a1a1a] text-3xl font-bold">60+</h3>
            <p className="text-[#333] text-sm text-center">Personal Trainers</p>
          </div>
          <div className="flex flex-col items-center gap-2">
            <img src={branchesIcon} alt="Branches" className="w-10 h-10 object-contain" />
            <h3 className="text-[#1a1a1a] text-3xl font-bold">70+</h3>
            <p className="text-[#333] text-sm text-center">Branches</p>
          </div>
          <div className="flex flex-col items-center gap-2">
            <img src={happyIcon} alt="Happy" className="w-10 h-10 object-contain" />
            <h3 className="text-[#1a1a1a] text-3xl font-bold">860+</h3>
            <p className="text-[#333] text-sm text-center">Happy Customers</p>
          </div>
          <div className="flex flex-col items-center gap-2">
            <img src={classesIcon} alt="Classes" className="w-10 h-10 object-contain" />
            <h3 className="text-[#1a1a1a] text-3xl font-bold">52+</h3>
            <p className="text-[#333] text-sm text-center">Weekly Classes</p>
          </div>
        </div>

        {/* Image */}
        <div className="relative flex items-center justify-center w-full max-w-[360px] sm:max-w-[440px]">
          {/* Mandala */}
          <div className="absolute inset-0 flex items-center justify-center z-0">
            <svg viewBox="0 0 500 500" width="320" height="320" xmlns="http://www.w3.org/2000/svg" style={{ opacity: 0.2 }}>
              {[240,210,180,150,120,90,60,30].map((r, i) => <circle key={i} cx="250" cy="250" r={r} fill="none" stroke="#4a9e6b" strokeWidth="0.8" />)}
              {[0,30,60,90,120,150,180,210,240,270,300,330].map((deg, i) => <ellipse key={`op-${i}`} cx="250" cy="115" rx="18" ry="50" fill="#4a9e6b" transform={`rotate(${deg}, 250, 250)`} opacity="0.5" />)}
              <circle cx="250" cy="250" r="8" fill="#2d6a4f" opacity="0.7" />
            </svg>
          </div>
          <img src={meditationLady} alt="Meditation" className="relative z-10 w-full object-contain" />
          {/* Heart Rate badge */}
          <div className="absolute right-[-10px] sm:right-[-20px] top-[45%] z-20 bg-[#659180] rounded-xl px-3 py-1.5 flex items-center gap-2 shadow-sm">
            <img src={heartIcon} alt="Heart" className="w-7 h-7 object-contain" />
            <div>
              <p className="text-white text-[10px] font-bold leading-none">Heart Rate</p>
              <p className="text-white text-[10px] leading-none mt-1">168 bpm</p>
            </div>
          </div>
        </div>
      </div>

      {/* ── Desktop layout (lg+): original design ── */}
      <div className="hidden lg:flex flex-row items-center justify-between w-full">

        {/* Left Stats */}
        <div className="flex flex-col gap-16 items-start flex-shrink-0">
          <div className="bg-[#d4c98a] rounded-r-2xl pr-10 py-8 flex flex-col items-end w-[340px] xl:w-[400px]" style={{ paddingLeft: '40px', gap: '8px' }}>
            <img src={trainersIcon} alt="Trainers" className="w-12 h-12 object-contain mr-4" />
            <h3 className="text-[#1a1a1a] text-4xl font-bold">60+</h3>
            <p className="text-[#333] text-sm text-center mr-[-10px]">Personal Trainers</p>
          </div>
          <div className="flex flex-col items-center gap-2 w-[500px] xl:w-[630px]">
            <img src={branchesIcon} alt="Branches" className="w-12 h-12 object-contain" />
            <h3 className="text-[#1a1a1a] text-4xl font-bold">70+</h3>
            <p className="text-[#333] text-sm text-center">Branches</p>
          </div>
        </div>

        {/* Center Image with Mandala */}
        <div className="relative flex items-center justify-center flex-1 min-h-[500px] ml-[-50px]">
          <div className="absolute inset-0 flex items-center justify-center z-0 ml-[-48px]">
            <svg viewBox="0 0 500 500" width="460" height="460" xmlns="http://www.w3.org/2000/svg" style={{ opacity: 0.25 }}>
              {[240,210,180,150,120,90,60,30].map((r, i) => <circle key={i} cx="250" cy="250" r={r} fill="none" stroke="#4a9e6b" strokeWidth="0.8" />)}
              {[0,30,60,90,120,150,180,210,240,270,300,330].map((deg, i) => <ellipse key={`op-${i}`} cx="250" cy="115" rx="18" ry="50" fill="#4a9e6b" transform={`rotate(${deg}, 250, 250)`} opacity="0.5" />)}
              {[15,45,75,105,135,165,195,225,255,285,315,345].map((deg, i) => <ellipse key={`mp-${i}`} cx="250" cy="145" rx="12" ry="35" fill="#6dac74" transform={`rotate(${deg}, 250, 250)`} opacity="0.5" />)}
              {[0,30,60,90,120,150,180,210,240,270,300,330].map((deg, i) => <ellipse key={`ip-${i}`} cx="250" cy="175" rx="9" ry="25" fill="#90c695" transform={`rotate(${deg}, 250, 250)`} opacity="0.6" />)}
              {[0,45,90,135,180,225,270,315].map((deg, i) => <ellipse key={`sp-${i}`} cx="250" cy="200" rx="6" ry="18" fill="#4a9e6b" transform={`rotate(${deg}, 250, 250)`} opacity="0.6" />)}
              {[0,30,60,90,120,150,180,210,240,270,300,330].map((deg, i) => <circle key={`dot-${i}`} cx="250" cy="22" r="4" fill="#4a9e6b" transform={`rotate(${deg}, 250, 250)`} opacity="0.6" />)}
              {[0,60,120,180,240,300].map((deg, i) => <ellipse key={`cf-${i}`} cx="250" cy="228" rx="5" ry="14" fill="#2d6a4f" transform={`rotate(${deg}, 250, 250)`} opacity="0.7" />)}
              <circle cx="250" cy="250" r="8" fill="#2d6a4f" opacity="0.7" />
            </svg>
          </div>
          <img src={meditationLady} alt="Meditation" className="relative z-10 w-full max-w-[500px] object-contain ml-[-50px]" />
          <div className="absolute right-[-25%] top-[45%] z-20 bg-[#659180] rounded-xl px-4 py-2 flex items-center gap-2 shadow-sm">
            <img src={heartIcon} alt="Heart" className="w-9 h-9 object-contain" />
            <div>
              <p className="text-white text-xs font-bold leading-none">Heart Rate</p>
              <p className="text-white text-xs leading-none mt-1">168 bpm</p>
            </div>
          </div>
        </div>

        {/* Right Stats */}
        <div className="flex flex-col gap-16 items-center flex-shrink-0 pr-10">
          <div className="flex flex-col items-center gap-2 w-[380px] xl:w-[450px]">
            <img src={happyIcon} alt="Happy" className="w-10 h-10 object-contain" />
            <h3 className="text-[#1a1a1a] text-4xl font-bold">860+</h3>
            <p className="text-[#333] text-sm text-center">Happy Customers</p>
          </div>
          <div className="flex flex-col items-center gap-2 w-[250px]">
            <img src={classesIcon} alt="Classes" className="w-10 h-10 object-contain" />
            <h3 className="text-[#1a1a1a] text-4xl font-bold">52+</h3>
            <p className="text-[#333] text-sm text-center">Weekly Classes</p>
          </div>
        </div>

      </div>
    </section>
  )
}

export default MeditationSection;
