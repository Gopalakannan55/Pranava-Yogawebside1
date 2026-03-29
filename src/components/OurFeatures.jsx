import React from 'react'
import aboutImage from '../assets/images/about-yoga.png'
import expertIcon from '../assets/images/expert-icon.png'
import holisticIcon from '../assets/images/holistic-icon.png'
import plansIcon from '../assets/images/plans-icon.png'
import communityIcon from '../assets/images/community-icon.png'

const features = [
  { icon: expertIcon,   title: 'Expert Guidance',    desc: 'Our certified instructors offer expert guidance, ensuring a safe and effective practice' },
  { icon: holisticIcon, title: 'Holistic Approach',  desc: 'Our certified instructors offer expert guidance, ensuring a safe and effective practice' },
  { icon: plansIcon,    title: 'Personalized Plans', desc: 'Our certified instructors offer expert guidance, ensuring a safe and effective practice' },
  { icon: communityIcon,title: 'Community Support',  desc: 'Our certified instructors offer expert guidance, ensuring a safe and effective practice' },
]

const OurFeatures = () => {
  return (
    <section className="w-full bg-[#f0faf5] relative overflow-hidden">
      <div className="flex flex-col lg:flex-row min-h-[400px] lg:min-h-[520px]">

        {/* Left — Features */}
        <div className="flex-1 flex flex-col justify-center px-6 sm:px-10 lg:px-16 py-10 lg:py-16 gap-8 sm:gap-10 lg:gap-14">
          {features.map((feature) => (
            <div key={feature.title} className="flex items-start gap-4 sm:gap-5 ml-0 sm:ml-6 lg:ml-[100px]">
              <img src={feature.icon} alt={feature.title} className="w-[48px] h-[48px] sm:w-[56px] sm:h-[56px] lg:w-[60px] lg:h-[60px] object-contain flex-shrink-0" />
              <div className="flex flex-col gap-1">
                <h3 className="text-[#1a1a1a] font-bold text-base sm:text-lg">{feature.title}</h3>
                <p className="text-gray-500 text-[12px] sm:text-sm leading-relaxed">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Right — Image */}
        <div className="flex-1 relative min-h-[280px] sm:min-h-[360px] lg:min-h-0">
          <img
            src={aboutImage}
            alt="Yoga"
            className="w-full h-full object-contain lg:absolute lg:inset-0"
          />
        </div>

      </div>
    </section>
  )
}

export default OurFeatures;
