import React, { useState } from 'react'
import client1 from '../assets/images/client1.png'
import client2 from '../assets/images/client2.png'
import client3 from '../assets/images/client3.png'
import startQuote from '../assets/images/start-quote.png'
import endQuote from '../assets/images/end-quote.png'

const testimonials = [
  { id: 0, image: client1, text: "I've reached a place where true wellness matters most. Our bodies are sacred — they are our responsibility. Nourish it with mindful movement, clean living, and loving care. Your body will return the gift." },
  { id: 1, image: client2, text: "I've reached a place where true wellness matters most. Our bodies are sacred — they are our responsibility. Nourish it with mindful movement, clean living, and loving care. Your body will return the gift." },
  { id: 2, image: client3, text: "I've reached a place where true wellness matters most. Our bodies are sacred — they are our responsibility. Nourish it with mindful movement, clean living, and loving care. Your body will return the gift." },
  { id: 3, image: client1, text: "I've reached a place where true wellness matters most. Our bodies are sacred — they are our responsibility. Nourish it with mindful movement, clean living, and loving care. Your body will return the gift." },
  { id: 4, image: client2, text: "I've reached a place where true wellness matters most. Our bodies are sacred — they are our responsibility. Nourish it with mindful movement, clean living, and loving care. Your body will return the gift." },
]

const Reviews = () => {
  const [activeIndex, setActiveIndex] = useState(0)

  const handlePrev = () => setActiveIndex((prev) => Math.max(0, prev - 1))
  const handleNext = () => setActiveIndex((prev) => Math.min(testimonials.length - 1, prev + 1))

  const visibleIndices = [activeIndex - 1, activeIndex, activeIndex + 1].filter(
    (i) => i >= 0 && i < testimonials.length
  )

  return (
    <section className="w-full bg-white py-14 sm:py-16 lg:py-20 px-4 sm:px-6 relative overflow-hidden">

   
      <div className="absolute top-0 left-0 w-[200px] sm:w-[300px] h-[200px] sm:h-[300px] opacity-5 pointer-events-none">
        {[300, 250, 200, 150, 100].map((size, i) => (
          <div key={i} className="absolute rounded-full border border-green-400"
            style={{ width: size, height: size, top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }} />
        ))}
      </div>

      <div className="max-w-[1100px] mx-auto">

  
        <h2 className="text-[#3aaa6e] text-2xl sm:text-3xl lg:text-4xl font-bold text-center mb-3 sm:mb-4">
          What Our Clients Say
        </h2>


        <p className="text-gray-500 text-[12px] sm:text-sm text-center leading-relaxed mb-12 sm:mb-16 lg:mb-20 max-w-[600px] mx-auto">
          Discover how Pranava Yoga has transformed lives through mindful movement, inner peace,
          and holistic well-being. Hear directly from our community of happy and balanced souls.
        </p>


        <div className="flex items-start justify-center gap-3 sm:gap-4 lg:gap-6 mb-10 sm:mb-12 flex-col sm:flex-row">
          {visibleIndices.map((idx) => {
            const t = testimonials[idx]
            const isCenter = idx === visibleIndices[Math.floor(visibleIndices.length / 2)]
            return (
              <div
                key={t.id}
                className="relative flex flex-col w-full sm:flex-1 sm:max-w-[400px] mx-auto sm:mx-0"
                style={{
                  background: isCenter ? '#e8f5e9' : '#ffffff',
                  border: '2px solid lightgray',
                  borderColor: isCenter ? '#81c784' : '#c8e6c9',
                  borderRadius: '12px',
                  padding: '32px 24px 24px',
                  marginTop: '40px',
                }}
              >
            
                <div style={{ position: 'absolute', top: '-50px', left: '16px' }}>
                  <img src={t.image} alt="Client"
                    style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover', border: '3px solid #ffffff', boxShadow: '0 2px 8px rgba(0,0,0,0.12)' }} />
                </div>

             
                <div className="mb-3">
                  <img src={startQuote} alt="open-quote" className="w-7 h-7 sm:w-8 sm:h-8 object-contain ml-[-16px] sm:ml-[-20px]" />
                </div>

                <p className="text-gray-600 text-[12px] sm:text-sm leading-relaxed text-center flex-1">{t.text}</p>

          
                <div className="flex justify-end mt-3">
                  <img src={endQuote} alt="close-quote" className="w-7 h-7 sm:w-8 sm:h-8 object-contain" />
                </div>
              </div>
            )
          })}
        </div>

        {/* Dots + Arrows */}
        <div className="flex items-center justify-center gap-4 mt-4">
          <button
            onClick={handlePrev}
            disabled={activeIndex === 0}
            className="text-[#2d6a4f] transition-colors disabled:opacity-30 bg-transparent border-none cursor-pointer leading-none"
            style={{ fontSize: '40px', lineHeight: '1' }}
          >‹</button>

          <div className="flex items-center gap-2">
            {testimonials.map((_, i) => (
              <button key={i} onClick={() => setActiveIndex(i)} className="rounded-full border-none cursor-pointer transition-all duration-200 block"
                style={{ width: i === activeIndex ? 14 : 9, height: i === activeIndex ? 14 : 9, minWidth: i === activeIndex ? 14 : 9, background: i === activeIndex ? '#2d6a4f' : '#ccc', padding: 0, margin: 0 }} />
            ))}
          </div>

          <button
            onClick={handleNext}
            disabled={activeIndex === testimonials.length - 1}
            className="text-[#2d6a4f] transition-colors disabled:opacity-30 bg-transparent border-none cursor-pointer leading-none"
            style={{ fontSize: '40px', lineHeight: '1' }}
          >›</button>
        </div>

      </div>
    </section>
  )
}

export default Reviews;
