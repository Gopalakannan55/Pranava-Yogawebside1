import React from 'react'
import heroImage from '../assets/images/pngwing-com1.png';
import lotusIcon from '../assets/images/clip-path-group.png';
import avatars from '../assets/images/frame-48099847.png';


const Hero = () => {
  return (
    <section className="w-full min-h-screen bg-white pt-[65px] sm:pt-[70px] lg:pt-[75px] overflow-hidden">
      <div className="max-w-[1300px] mx-auto px-6 sm:px-8 flex flex-col lg:flex-row items-center min-h-[calc(100vh-75px)] gap-8 lg:gap-0">

       
        <div className="flex-1 flex flex-col justify-center py-10 lg:py-0 text-center lg:text-left">

        
          <div className="-mb-10 -ml-6 sm:-ml-9 flex justify-center lg:justify-start pl-[40px]">
            <img src={lotusIcon} alt="Lotus" className="w-16 h-16 sm:w-20 sm:h-20 object-contain" />
          </div>

       
          <h1 className=" pl-[40px] text-[#1a1a1a] text-[32px] sm:text-[40px] md:text-5xl lg:text-6xl font-semibold leading-tight mb-5 lg:mb-6 p">
            Empower your  mind <span className="font-playfair italic font-bold text-[#1A2E22]">
  &#38;
</span>Body Potential
          </h1>

        
          <p className=" pl-[40px] text-gray-500 text-sm md:text-base leading-relaxed mb-6 lg:mb-8 max-w-[450px] mx-auto lg:mx-0">
            Reconnect with your inner peace and elevate your spirit through mindful
            movement. Experience the timeless art of yoga with Pranava.
          </p>

         
          <div className=" pl-[40px] flex items-center gap-3 sm:gap-4 mb-8 lg:mb-10 flex-wrap justify-center lg:justify-start">
            <button className="  border-2 border-[#2d6a4f] text-[#2d6a4f] hover:bg-[#2d6a4f] hover:text-white text-sm font-semibold px-5 sm:px-6 py-2.5 sm:py-3 rounded-md transition-all duration-300 bg-transparent cursor-pointer flex items-center gap-2">
              Get Started <i className="fa-solid fa-arrow-right-long pl-[10px]"></i>
            </button>
            <button className="bg-[#216F25] hover:bg-[#1f4f3a] text-white text-sm font-semibold px-5 sm:px-6 py-2.5 sm:py-3 rounded-md transition-colors duration-300 border-none cursor-pointer">
              View Classes
            </button>
          </div>

         
          <div className="pl-[40px] flex items-center gap-3 justify-center lg:justify-start">
            <img src={avatars} alt="Happy Clients" className="h-8 sm:h-10 object-contain" />
            <p className="text-[#333] text-sm font-semibold">1000+ Happy client</p>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex-1 flex items-end justify-center relative min-h-[300px] sm:min-h-[400px] lg:min-h-[500px] w-full">

          {/* Green Spread Background */}
          <div className="absolute inset-0 flex items-center justify-end">
            <div className="w-[70%] h-[80%] bg-[#95b297] rounded-[60%] blur-[60px] opacity-80 mr-10 sm:mr-20"></div>
          </div>

          {/* Green Mat */}
          <div className="absolute bottom-0 left-[1%] h-[40px] sm:h-[50px] bg-[#044b31] opacity-60 z-10 w-[60%] sm:w-[570px] transform skew-x-[-35deg]"></div>

      
          <img
            src={heroImage}
            alt="Yoga"
            className="relative z-20 w-full max-w-[320px] sm:max-w-[450px] lg:max-w-[550px] object-contain drop-shadow-lg"
          />
        </div>
      </div>
    </section>
  )
}

export default Hero
