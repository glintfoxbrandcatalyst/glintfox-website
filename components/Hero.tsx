import React from 'react'

const Hero = () => {
  return (
    <video
      className="w-full h-[60vh] md:h-auto md:aspect-[1596/954] object-cover bg-[#FAF9F6]"
      autoPlay
      loop
      muted
      playsInline
    >
      <source src="/web-banner2.mp4" type="video/mp4" />
    </video> 
  )
}

export default Hero
