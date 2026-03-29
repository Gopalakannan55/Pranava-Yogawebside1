import service1 from "../assets/images/serviceimg1.png"
import service2 from "../assets/images/serviceimg2.png"

const ServicesSection= () => {
  return (
    <section className="w-full bg-[#EEF7F4] py-10 sm:py-[50px] px-4 sm:px-8 lg:px-[50px]">

      {/* ── Outer border box ── */}
      <div className="relative w-full border-[1px] border-[#D4EDE5] rounded-2xl overflow-visible"
        style={{ minHeight: '400px' }}>

        {/* Corner diamonds */}
        <div className="absolute top-[-5px] left-1/2 -translate-x-1/2 w-2.5 h-2.5 rotate-45 bg-[#C2DDD4]" />
        <div className="absolute bottom-[-5px] left-1/2 -translate-x-1/2 w-2.5 h-2.5 rotate-45 bg-[#C2DDD4]" />
        <div className="absolute left-[-5px] top-1/2 -translate-y-1/2 w-2.5 h-2.5 rotate-45 bg-[#C2DDD4]" />
        <div className="absolute right-[-5px] top-1/2 -translate-y-1/2 w-2.5 h-2.5 rotate-45 bg-[#C2DDD4]" />

        {/* Center lines — desktop only */}
        <div className="hidden lg:block absolute top-1/2 left-0 right-0 -translate-y-1/2 border-t-[1.5px] border-[#D4EDE5] z-0" />
        <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 -translate-x-1/2 border-l-[1.5px] border-[#D4EDE5] z-0" />
        <div className="hidden lg:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[8px] h-[8px] rotate-45 bg-[#C2DDD4] z-10" />

        {/* Mobile/Tablet layout: stacked */}
        <div className="lg:hidden flex flex-col gap-6 p-6 sm:p-10 z-10 relative">

          {/* Top text */}
          <div className="flex flex-col gap-3">
            <h2 className="font-['Playfair_Display'] text-[24px] sm:text-[28px] font-bold leading-[1.2] text-[#1A2E22]">
              Flow with Ease
            </h2>
            <p className="text-[12px] sm:text-[13px] leading-[1.8] text-[#6B7B6E]">
              Prepare for your first yoga journey or deepen your practice effortlessly with our personalized yoga programs.
            </p>
            <button className="flex items-center gap-2 w-fit px-5 py-2.5 rounded-md bg-[#216F25] text-white text-[13px] font-semibold hover:bg-[#1a5a1e] transition-all duration-300 cursor-pointer">
              Read More <i className="fa-solid fa-arrow-right-long pl-[10px]"></i>
            </button>
          </div>

          {/* Images row */}
          <div className="flex gap-4 justify-center">
            <div className="w-[140px] h-[180px] sm:w-[160px] sm:h-[200px] overflow-hidden rounded-lg">
              <img src={service1} alt="Yoga meditation pose" className="w-full h-full object-cover" />
            </div>
            <div className="w-[140px] h-[180px] sm:w-[160px] sm:h-[200px] overflow-hidden rounded-lg">
              <img src={service2} alt="Yoga standing pose" className="w-full h-full object-cover object-top" />
            </div>
          </div>

          {/* Bottom text */}
          <div className="flex flex-col gap-3">
            <h2 className="font-['Playfair_Display'] text-[22px] sm:text-[26px] font-bold leading-[1.25] text-[#1A2E22]">
              What we offer for your growth
            </h2>
            <p className="text-[12px] sm:text-[13px] leading-[1.8] text-[#6B7B6E]">
              Prepare for your first yoga journey or deepen your practice effortlessly with our personalized yoga programs.
            </p>
            <button className="flex items-center gap-2 w-fit px-5 py-2.5 rounded-md bg-[#216F25] text-white text-[13px] font-semibold hover:bg-[#1a5a1e] transition-all duration-300 cursor-pointer">
              Read More <i className="fa-solid fa-arrow-right-long pl-[10px]"></i>
            </button>
          </div>
        </div>

        {/* Desktop layout: original absolute positioning */}
        <div className="hidden lg:block" style={{ height: '560px' }}>

          {/* TOP-LEFT: Text */}
          <div className="absolute top-0 left-0 w-1/2 h-1/2 flex flex-col justify-center px-14 gap-4 z-10">
            <h2 className="font-['Playfair_Display'] text-[32px] font-bold leading-[1.2] text-[#1A2E22]">
              Flow with Ease
            </h2>
            <p className="text-[13px] leading-[1.8] text-[#6B7B6E] max-w-[320px]">
              Prepare for your first yoga journey or deepen your practice
              effortlessly with our personalized yoga programs. Explore
              strength, flexibility, and mindfulness with our expert guidance.
            </p>
            <button className="flex items-center gap-2 w-fit px-5 py-2.5 rounded-md bg-[#216F25] text-white text-[13px] font-semibold hover:bg-[#1a5a1e] transition-all duration-300 cursor-pointer">
              Read More <i className="fa-solid fa-arrow-right-long pl-[10px]"></i>
            </button>
          </div>

          {/* BOTTOM-RIGHT: Text */}
          <div className="absolute bottom-0 right-0 w-1/2 h-1/2 flex flex-col justify-center px-14 gap-3 z-10">
            <h2 className="font-['Playfair_Display'] text-[28px] font-bold leading-[1.25] text-[#1A2E22]">
              What we offer for your growth
            </h2>
            <p className="text-[13px] leading-[1.8] text-[#6B7B6E] max-w-[320px]">
              Prepare for your first yoga journey or deepen your practice
              effortlessly with our personalized yoga programs. Explore
              strength, flexibility, and mindfulness with our expert guidance.
            </p>
            <button className="flex items-center gap-2 w-fit px-5 py-2.5 rounded-md bg-[#216F25] text-white text-[13px] font-semibold hover:bg-[#1a5a1e] transition-all duration-300 cursor-pointer">
              Read More <i className="fa-solid fa-arrow-right-long pl-[10px]"></i>
            </button>
          </div>

          {/* Service image 1 */}
          <div className="absolute z-20 overflow-hidden" style={{ width: '180px', height: '240px', bottom: '280px', left: '50%', transform: 'translateY(-100)' }}>
            <img src={service1} alt="Yoga meditation pose" className="w-full h-full object-cover object-center" />
          </div>
          {/* Service image 2 */}
          <div className="absolute z-20 overflow-hidden" style={{ width: '180px', height: '240px', top: '230px', left: '36%', transform: 'translateX(-100)' }}>
            <img src={service2} alt="Yoga standing pose" className="w-full h-full object-cover object-top" />
          </div>
        </div>

      </div>
    </section>
  )
}

export default ServicesSection;
