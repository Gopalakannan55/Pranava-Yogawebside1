import React from 'react'

import bodyBalanceImg from '../assets/images/body-balance.png'
import relaxationImg  from '../assets/images/relaxation.png'
import mindfulImg     from '../assets/images/mindful-cardio.png'
import powerYogaImg   from '../assets/images/power-yoga.png'

// ── Button ───────────────────────────────────────────
const ReadMore = () => (
  <button className="flex items-center justify-center w-[140px] sm:w-[150px] h-[38px] sm:h-[40px] border border-black text-sm font-medium transition-all duration-300 ml-8 sm:ml-[50px] p-[10px]">
    Read More <i className="fa-solid fa-arrow-right-long pl-[10px]"></i>
  </button>
)

// ── Text Card ────────────────────────────────────────
const TextCard = ({ title, desc, bg, side }) => {
  return (
    <div className={`
      flex flex-col justify-center
      h-full min-h-[180px] sm:min-h-[210px] lg:h-[230px] py-5 sm:py-6 ${bg}
      ${side === 'right' ? 'rounded-l-xl' : ''}
      ${side === 'left'  ? 'rounded-r-xl' : ''}
    `}>
      <h3 className="font-bold text-gray-900 text-[14px] sm:text-[16px] lg:text-[18px] mb-2 sm:mb-3 pl-6 sm:pl-[50px] pr-5">
        {title}
      </h3>
      <p className="text-gray-500 text-[12px] sm:text-[13px] lg:text-[14px] leading-5 sm:leading-6 mb-4 sm:mb-5 pl-6 sm:pl-[50px] pr-5">
        {desc}
      </p>
      <ReadMore />
    </div>
  )
}

// ── Data ─────────────────────────────────────────────
const rows = [
  {
    id: 1,
    image: bodyBalanceImg,
    title: 'Body Balance Yoga',
    desc: 'Awaken strength and flexibility through dynamic yoga flows. Find your full body balance and experience powerful sequences designed to energize your body and mind.',
    bg: 'bg-[#FFF1CF]',
    imageLeft: true,
  },
  {
    id: 2,
    image: relaxationImg,
    title: 'Relaxation Programs',
    desc: 'Balance tension and calm your mind with guided relaxation and meditation practices. These sessions help reduce stress, improve sleep quality, and bring mental clarity.',
    bg: 'bg-[#F0FFCF]',
    imageLeft: false,
  },
  {
    id: 3,
    image: mindfulImg,
    title: 'Mindful Cardio Flow',
    desc: 'Boost your vitality with energizing Vinyasa yoga sequences designed for heart health and stamina. Improve breathing patterns, circulation, and endurance.',
    bg: 'bg-[#CFFFE8]',
    imageLeft: true,
  },
  {
    id: 4,
    image: powerYogaImg,
    title: 'Power Yoga Pro',
    desc: 'Challenge your limits and build endurance with our powerful yoga sessions crafted for strength and agility. Enhance flexibility, muscle tone, and overall fitness.',
    bg: 'bg-[#CFEBFF]',
    imageLeft: false,
  },
]

// ── Main Section ─────────────────────────────────────
const YogaClassesSection = () => {
  return (
    <section className="w-full bg-white py-8 sm:py-[40px]">
      <div className="max-w-[1400px] mx-auto flex flex-col gap-4 sm:gap-6 px-1">

        {rows.map((row, index) => (
          <div key={row.id} className="flex w-full gap-3 sm:gap-4 flex-col sm:flex-row">

            {/* FIRST ROW (60/40) */}
            {index === 0 ? (
              <>
                <div className="w-full sm:w-[60%] overflow-hidden">
                  <img
                    src={row.image}
                    alt=""
                    className="w-full h-[200px] sm:h-[220px] lg:h-[230px] object-cover rounded-r-xl transition-transform duration-500 hover:scale-[1.015]"
                  />
                </div>
                <div className="w-full sm:w-[40%]">
                  <TextCard {...row} side="right" />
                </div>
              </>
            ) : (
              row.imageLeft ? (
                <>
                  <div className="w-full sm:w-1/2 overflow-hidden">
                    <img
                      src={row.image}
                      alt=""
                      className="w-full h-[200px] sm:h-[220px] lg:h-[230px] object-cover rounded-r-xl transition-transform duration-500 hover:scale-[1.015]"
                    />
                  </div>
                  <div className="w-full sm:w-1/2">
                    <TextCard {...row} side="right" />
                  </div>
                </>
              ) : (
                <>
                  {/* on mobile: image first, text second */}
                  <div className="w-full sm:hidden overflow-hidden">
                    <img
                      src={row.image}
                      alt=""
                      className="w-full h-[200px] object-cover rounded-r-xl transition-transform duration-500 hover:scale-[1.015]"
                    />
                  </div>
                  <div className="w-full sm:w-1/2">
                    <TextCard {...row} side="left" />
                  </div>
                  <div className="hidden sm:block sm:w-1/2 overflow-hidden">
                    <img
                      src={row.image}
                      alt=""
                      className="w-full h-[220px] lg:h-[230px] object-cover rounded-l-xl transition-transform duration-500 hover:scale-[1.015]"
                    />
                  </div>
                </>
              )
            )}

          </div>
        ))}

      </div>
    </section>
  )
}

export default YogaClassesSection;
