import groupYoga from "../assets/images/group-yoga.png";

const Programs = () => {
  return (
    <section className="w-full bg-[#EEF7F4] py-10 sm:py-14 lg:py-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center">

    
      <div className="relative w-full max-w-[1200px] border border-[#A8CFC4] rounded-2xl p-6 sm:p-8 lg:p-10 flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-10 bg-[#EEF7F4]">

        {/* Horizontal dashed center line — desktop only */}
        <div className="hidden lg:block absolute top-1/2 left-0 right-0 -translate-y-1/2 border-t-[1.5px] border-[#D4EDE5] z-0" />
        {/* Vertical dashed center line — desktop only */}
        <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 -translate-x-1/2 border-l-[1.5px] border-[#D4EDE5] z-0" />

        {/* Diamond decorators */}
        <div className="hidden lg:block absolute top-[-8px] left-1/2 -translate-x-1/2 w-2.5 h-2.5 rotate-45 bg-[#A8CFC4]" />
        <div className="hidden lg:block absolute bottom-[-8px] left-1/2 -translate-x-1/2 w-2.5 h-2.5 rotate-45 bg-[#A8CFC4]" />
        <div className="hidden lg:block absolute left-[-8px] top-1/2 -translate-y-1/2 w-2.5 h-2.5 rotate-45 bg-[#A8CFC4]" />
        <div className="hidden lg:block absolute right-[-8px] top-1/2 -translate-y-1/2 w-2.5 h-2.5 rotate-45 bg-[#A8CFC4]" />


        <div className="flex flex-col gap-4 sm:gap-6 w-full lg:max-w-[420px] text-center lg:text-left relative z-10">

      
          <h2 className="font-['Playfair_Display'] text-[28px] sm:text-[34px] lg:text-[42px] font-bold leading-[1.15] text-[#1A2E22]">
            Group YOGA
          </h2>

          {/* Description */}
          <p className="font-['Lato'] text-[13px] sm:text-[14px] leading-[1.8] text-[#6B7B6E]">
            Many desktop publishing packages and web page editors now use Lorem
            Ipsum as their default model text, and a search for 'lorem ipsum' will
            uncover many web sites still in their infancy.
          </p>

          <div className="flex items-center gap-4 sm:gap-6 mt-1 sm:mt-2 justify-center lg:justify-start flex-wrap">
            <button className="flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 border border-[#2D7A5F] text-[#2D7A5F] text-[13px] sm:text-[14px] font-semibold font-['Lato'] transition-all duration-300 hover:bg-[#2D7A5F] hover:text-white">
              Read More
              <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button className="ml-[150px] w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#A8CFC4] flex items-center justify-center text-[#A8CFC4] transition-all duration-300 hover:border-[#2D7A5F] hover:text-[#2D7A5F]">
              <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
                <path d="M13 8H3M7 12l-4-4 4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button className="bg-[#216F25] w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-white transition-all duration-300 hover:bg-[#1A5040]">
              <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>

      
        <div className="relative w-full max-w-[400px] sm:max-w-[460px] lg:w-[480px] h-[220px] sm:h-[280px] lg:h-[320px] rounded-2xl overflow-hidden mx-auto lg:mx-0 flex-shrink-0 z-10">
          <img
            src={groupYoga}
            alt="Group yoga class"
            className="w-full h-full object-cover object-center"
          />
         
        </div>

      </div>
    </section>
  );
};

export default Programs;