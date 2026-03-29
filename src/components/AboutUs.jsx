import liststar from "../assets/images/liststar.png";

const AboutUs= () => {
  return (
    <section className="w-full bg-white py-10 sm:py-14 lg:py-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center">

      {/* Outer dashed border card */}
      <div className="relative w-full max-w-[1100px] border border-[#A8CFC4] rounded-2xl px-6 sm:px-10 lg:px-16 py-10 sm:py-12 lg:py-14 flex flex-col items-center text-center bg-white">

        {/* Diamond corner decorators */}
        <div className="absolute top-[-7px] left-1/2 -translate-x-1/2 w-2.5 h-2.5 rotate-45 bg-[#A8CFC4]" />
        <div className="absolute bottom-[-7px] left-1/2 -translate-x-1/2 w-2.5 h-2.5 rotate-45 bg-[#A8CFC4]" />
        <div className="absolute left-[-7px] top-1/2 -translate-y-1/2 w-2.5 h-2.5 rotate-45 bg-[#A8CFC4]" />
        <div className="absolute right-[-7px] top-1/2 -translate-y-1/2 w-2.5 h-2.5 rotate-45 bg-[#A8CFC4]" />

        <div className="flex items-center gap-2 mb-4 sm:mb-5 lg:mb-9 ml-[-10px]">
          <img src={liststar} alt="Pranava star" className="w-7 h-7 sm:w-8 sm:h-8 lg:w-10 lg:h-10 mb-5 sm:mb-7" />
          <span className="text-[#3aaa6e] text-2xl sm:text-3xl lg:text-4xl font-bold text-center mb-2 sm:mb-4">
            About Pranava
          </span>
        </div>

       
        <h2 className="font-['Playfair_Display'] text-[26px] sm:text-[32px] lg:text-[38px] xl:text-[44px] font-bold leading-[1.2] text-[#1A2E22] mb-5 sm:mb-6 lg:mb-7 max-w-[700px]">
          Discover the Art of Inner Harmony
        </h2>

        {/* Body text */}
        <p className="font-['Lato'] text-[12px] sm:text-[13px] lg:text-[14px] leading-[1.9] text-[#6B7B6E] max-w-[820px]">
          At Pranava, we believe that yoga is more than a practice — it's a way of life. Rooted in ancient wisdom
          and adapted for modern living, our programs are designed to guide you toward physical strength, emotional
          balance, and mindful living. Whether you are just beginning your journey or deepening an existing
          practice, our expert instructors, serene environment, and holistic approach will inspire your
          transformation. Reconnect with your true self. Breathe, move, and grow with Pranava.
        </p>
      </div>
    </section>
  );
};

export default AboutUs;
