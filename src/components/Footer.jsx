import React from 'react'
import logo from '../assets/images/logo1.png'
import footerBg from '../assets/images/footer-bg.jpg'
import locationIcon from '../assets/images/location-icon.png'
import phoneIcon from '../assets/images/phone-icon.png'
import emailIcon from '../assets/images/email-icon.png'
import clockIcon from '../assets/images/clock-icon.png'
import fbIcon from '../assets/images/fb-icon.png'
import twitterIcon from '../assets/images/twitter-icon.png'
import youtubeIcon from '../assets/images/youtube-icon.png'
import linkedinIcon from '../assets/images/linkedin-icon.png'

const Footer = () => {
  return (
    <footer className="relative w-full overflow-hidden" style={{ background: '#2a2a3a' }}>

      {/* Background yoga silhouette */}
      <div className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
        style={{ backgroundImage: `url(${footerBg})` }} />


      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-16">

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-10">

    
          <div className="flex flex-col gap-4 sm:gap-5 w-full lg:w-[280px] lg:flex-shrink-0">
            <img src={logo} alt="Pranava Yoga" className="h-[50px] sm:h-[60px] object-contain object-left" />
            <div className="flex flex-col gap-3 sm:gap-4 mt-1 sm:mt-2">
              <div className="flex items-start gap-3">
                <img src={locationIcon} alt="Location" className="w-4 h-4 sm:w-5 sm:h-5 object-contain mt-0.5 flex-shrink-0" />
                <p className="text-gray-300 text-[12px] sm:text-sm leading-relaxed">66 Gandhi Street 512 B, Town Hall,<br />Gandipuram.</p>
              </div>
              <div className="flex items-center gap-3">
                <img src={phoneIcon} alt="Phone" className="w-4 h-4 sm:w-5 sm:h-5 object-contain flex-shrink-0" />
                <p className="text-gray-300 text-[12px] sm:text-sm">(+91) 99944 55999</p>
              </div>
              <div className="flex items-center gap-3">
                <img src={emailIcon} alt="Email" className="w-4 h-4 sm:w-5 sm:h-5 object-contain flex-shrink-0" />
                <p className="text-gray-300 text-[12px] sm:text-sm">info@paranavayoga.com</p>
              </div>
              <div className="flex items-start gap-3">
                <img src={clockIcon} alt="Hours" className="w-4 h-4 sm:w-5 sm:h-5 object-contain mt-0.5 flex-shrink-0" />
                <p className="text-gray-300 text-[12px] sm:text-sm leading-relaxed">
                  Mon – Fri: 6:00 AM – 9:00 PM /<br />Sat – Sun: 09:00AM – 03:00 PM
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row flex-1 gap-8 sm:gap-10 lg:gap-16 xl:gap-40 lg:ml-[40px] xl:ml-[80px]">

            <div className="flex flex-col gap-3 sm:gap-4 flex-1">
              <h4 className="text-white font-bold text-sm sm:text-base tracking-widest uppercase mb-1 sm:mb-2">Quick Links</h4>
              {['Home', 'About', 'Class', 'Blog', 'Teacher Trainning', 'Pricing', 'Contact'].map((item) => (
                <a key={item} href="#" className="text-gray-300 text-[12px] sm:text-sm hover:text-white transition-colors no-underline">{item}</a>
              ))}
            </div>

           
            <div className="flex flex-col gap-3 sm:gap-4 flex-1">
              <h4 className="text-white font-bold text-sm sm:text-base tracking-widest uppercase mb-1 sm:mb-2">About Us</h4>
              {['About Pranava', 'Our Philosophy', 'Meet the Instructors', 'Testimonials'].map((item) => (
                <a key={item} href="#" className="text-gray-300 text-[12px] sm:text-sm hover:text-white transition-colors no-underline">{item}</a>
              ))}
            </div>

            <div className="flex flex-col gap-3 sm:gap-4 flex-1">
              <h4 className="text-white font-bold text-sm sm:text-base tracking-widest uppercase mb-1 sm:mb-2">Classes</h4>
              {['Hatha Yoga', 'Vinyasa Flow', 'Yin Yoga', 'Power Yoga', 'Meditation'].map((item) => (
                <a key={item} href="#" className="text-gray-300 text-[12px] sm:text-sm hover:text-white transition-colors no-underline">{item}</a>
              ))}
            </div>

          </div>
        </div>

        {/* Social Icons */}
        <div className="flex items-center justify-center gap-3 sm:gap-4 mt-10 sm:mt-12 lg:mt-14">
          {[
            { src: fbIcon,       alt: 'Facebook' },
            { src: twitterIcon,  alt: 'Twitter' },
            { src: youtubeIcon,  alt: 'YouTube' },
            { src: linkedinIcon, alt: 'LinkedIn' },
          ].map((icon) => (
            <a key={icon.alt} href="#"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-md flex items-center justify-center hover:opacity-80 transition-opacity">
              <img src={icon.src} alt={icon.alt} className="w-6 h-6 sm:w-7 sm:h-7 object-contain" />
            </a>
          ))}
        </div>

 
        <div className="mt-5" style={{ borderTop: '1px solid rgba(255,255,255,0.15)' }} />
      </div>

   
      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
        <p className="text-gray-400 text-[11px] sm:text-sm text-center">
          © 1999 - 2024 Pranava yoga. All Rights Reserved. | Terms & Conditions | Privacy Policy
        </p>
      </div>
    </footer>
  )
}

export default Footer;
