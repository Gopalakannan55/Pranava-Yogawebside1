import React, { useState } from 'react'
import phoneIcon from '../assets/images/phone-icon.png'
import emailIcon from '../assets/images/email-icon.png'
import clockIcon from '../assets/images/clock-icon.png'
import sendIcon from '../assets/images/send-icon.png'

const ContactUs = () => {
  const [email, setEmail] = useState('')
  const [form, setForm] = useState({ name: '', email: '', subject: '', phone: '', message: '' })

  const handleFormChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const handleSubmit = () => console.log('Form submitted:', form)

  return (
    <section className="w-full bg-[#f0faf5] relative overflow-hidden py-10 sm:py-14 lg:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1100px] mx-auto">
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-0">

          {/* LEFT — Get Quote + Get News */}
          <div className="flex-1 flex flex-col min-w-0">

            {/* GET QUOTE */}
            <div className="px-4 sm:px-6 lg:px-4 pt-6 sm:pt-8 lg:pt-10 pb-6 sm:pb-8 lg:pb-10 mx-0 sm:mx-4 lg:mx-10"
              style={{ borderBottom: '1px solid #c8e6c9' }}>
              <p className="text-[#2d6a4f] text-lg sm:text-xl lg:text-2xl font-bold tracking-widest uppercase mb-2 sm:mb-3">
                Get Quote
              </p>
              <h2 className="text-[#1a1a1a] text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">
                Request A Quote
              </h2>
              <p className="text-gray-500 text-sm leading-relaxed mb-6 sm:mb-8">
                We aim to empower individuals to take charge of their well-being through education
              </p>

              <div className="flex flex-col gap-4 sm:gap-5">
                <div className="flex items-center gap-3">
                  <img src={phoneIcon} alt="Phone" className="w-4 h-4 sm:w-5 sm:h-5 object-contain flex-shrink-0 brightness-0" />
                  <span className="text-[#1a1a1a] text-[13px] sm:text-sm">(+91) 99944 55999</span>
                </div>
                <div className="flex items-center gap-3">
                  <img src={emailIcon} alt="Email" className="w-4 h-4 sm:w-5 sm:h-5 object-contain flex-shrink-0 brightness-0" />
                  <span className="text-[#1a1a1a] text-[13px] sm:text-sm">info@paranavayoga.com</span>
                </div>
                <div className="flex items-start gap-3">
                  <img src={clockIcon} alt="Hours" className="w-4 h-4 sm:w-5 sm:h-5 object-contain flex-shrink-0 mt-0.5 brightness-0" />
                  <span className="text-[#1a1a1a] text-[13px] sm:text-sm leading-relaxed">
                    Mon – Fri : 6.00 AM – 9:00 PM /<br />
                    Sat – Sun : 09:00 AM – 3:00 PM
                  </span>
                </div>
              </div>
            </div>

            {/* GET NEWS */}
            <div className="p-4 sm:p-8 lg:p-10">
              <p className="text-[#2d6a4f] text-lg sm:text-xl lg:text-2xl font-bold tracking-widest uppercase mb-2 sm:mb-3">
                Get News
              </p>
              <p className="text-gray-500 text-sm leading-relaxed mb-4 sm:mb-6">
                Subscribe to our newsletter to receive updates on the latest news!
              </p>
              <div className="flex items-center bg-white border border-[#2D6A4F] rounded-full px-4 py-2 gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Subscribe with us"
                  className="flex-1 bg-transparent text-sm text-gray-600 placeholder-gray-400 border-none outline-none min-w-0"
                />
                <button className="bg-transparent border-none cursor-pointer p-1 hover:opacity-70 flex-shrink-0">
                  <img src={sendIcon} alt="Send" className="w-5 h-5 sm:w-6 sm:h-6 object-contain" />
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT — Contact Form */}
          <div
            className="flex-1 min-w-0 bg-white p-6 sm:p-8 lg:p-10 lg:ml-2 lg:mt-5 lg:mb-[35px] rounded-xl"
            style={{ border: '2px solid lightgray' }}
          >
            <p className=" text-[#2d6a4f] text-lg sm:text-xl lg:text-2xl font-bold tracking-widest uppercase mb-2 text-center">
              Contact Us
            </p>
            <h2 className=" text-2xl sm:text-3xl font-bold mb-6 sm:mb-8 text-center">
              Get In Touch
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-3 sm:mb-4">
              <div className="flex flex-col gap-1">
                <label className="text-[12px] sm:text-sm text-gray-600">Your name <span className="text-red-500">*</span></label>
                <input type="text" name="name" value={form.name} onChange={handleFormChange}
                  className="border border-gray-200 rounded-md px-3 sm:px-4 py-2.5 sm:py-3 text-sm outline-none focus:border-[#2d6a4f] transition-colors" />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[12px] sm:text-sm text-gray-600">Your Email <span className="text-red-500">*</span></label>
                <input type="email" name="email" value={form.email} onChange={handleFormChange} placeholder="Your email here"
                  className="border border-gray-200 rounded-md px-3 sm:px-4 py-2.5 sm:py-3 text-sm outline-none focus:border-[#2d6a4f] transition-colors" />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[12px] sm:text-sm text-gray-600">Your Subject <span className="text-red-500">*</span></label>
                <input type="text" name="subject" value={form.subject} onChange={handleFormChange} placeholder="Your subject here"
                  className="border border-gray-200 rounded-md px-3 sm:px-4 py-2.5 sm:py-3 text-sm outline-none focus:border-[#2d6a4f] transition-colors" />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[12px] sm:text-sm text-gray-600">Contact Number <span className="text-red-500">*</span></label>
                <input type="tel" name="phone" value={form.phone} onChange={handleFormChange} placeholder="Your phone here"
                  className="border border-gray-200 rounded-md px-3 sm:px-4 py-2.5 sm:py-3 text-sm outline-none focus:border-[#2d6a4f] transition-colors" />
              </div>
            </div>

            <div className="flex flex-col gap-1 mb-5 sm:mb-6">
              <label className="text-[12px] sm:text-sm text-gray-600">Message <span className="text-red-500">*</span></label>
              <textarea name="message" value={form.message} onChange={handleFormChange} placeholder="Tell us a few word" rows={3}
                className="border border-gray-200 px-3 sm:px-4 py-2.5 sm:py-3 text-sm outline-none focus:border-[#2d6a4f] transition-colors resize-none" />
            </div>

            <button onClick={handleSubmit}
              className="bg-[#216F25] hover:bg-[#1f4f3a] text-white text-sm font-semibold px-6 sm:px-7 py-2.5 sm:py-3 rounded-md border-none cursor-pointer transition-colors duration-300 w-full sm:w-auto">
              Send Message
            </button>
          </div>

        </div>
      </div>
    </section>
  )
}

export default ContactUs;
