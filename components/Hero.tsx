// "use client"
// import React from "react"
// import { motion } from "framer-motion"
// import { Button } from "@/components/ui/button"
// import { ArrowRight, Sparkles } from "lucide-react"
// export function Hero() {
//   const line1 = "We Catalyze Brands"
//   const line2 = "Into Market Leaders."
  
//   const containerVariants = {
//     hidden: { opacity: 1 },
//     visible: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.08,
//       },
//     },
//   }
//   const wordVariants = {
//     hidden: { y: "100%", opacity: 0 },
//     visible: {
//       y: 0,
//       opacity: 1,
//       transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] as const },
//     },
//   }
//   const subtextVariants = {
//     hidden: { opacity: 0, y: 20 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: { duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] as const },
//     },
//   }
//   const tickerItems = [
//     "SEO ARCHITECTURE",
//     "PAID ADS OPTIMIZATION",
//     "SOCIAL BRANDING",
//     "CONVERSION OPTIMIZATION",
//     "WEB EXPERIENCE DESIGN",
//     "BRAND IDENTITY",
//   ]
//   const handleScrollTo = (id: string) => {
//     const target = document.querySelector(id)
//     if (target) {
//       target.scrollIntoView({ behavior: "smooth" })
//     }
//   }
//   return (
//     <section className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-[#FAF9F6] pt-32 pb-12">
//       {/* Kinetic Background Element */}
//       <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center">
//         <motion.div
//           animate={{
//             rotate: 360,
//           }}
//           transition={{
//             duration: 40,
//             repeat: Infinity,
//             ease: "linear",
//           }}
//           className="absolute right-[-10%] top-[10%] md:right-[5%] md:top-[15%] w-[350px] h-[350px] md:w-[600px] md:h-[600px] opacity-10 md:opacity-20"
//         >
//           <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
//             <defs>
//               <linearGradient id="kineticGrad" x1="0%" y1="0%" x2="100%" y2="100%">
//                 <stop offset="0%" stopColor="#C8FF00" />
//                 <stop offset="50%" stopColor="#FAF9F6" />
//                 <stop offset="100%" stopColor="#C8FF00" />
//               </linearGradient>
//             </defs>
//             {/* Outer dotted circles */}
//             <circle cx="100" cy="100" r="90" stroke="#0A0A0A" strokeWidth="0.5" strokeDasharray="3 3" />
//             <circle cx="100" cy="100" r="75" stroke="#0A0A0A" strokeWidth="0.5" strokeDasharray="6 6" />
            
//             {/* Abstract Kinetic Shards */}
//             <path d="M100 10 L120 70 L100 80 L80 70 Z" fill="url(#kineticGrad)" stroke="#0A0A0A" strokeWidth="0.75" />
//             <path d="M100 190 L120 130 L100 120 L80 130 Z" fill="url(#kineticGrad)" stroke="#0A0A0A" strokeWidth="0.75" />
//             <path d="M10 100 L70 120 L80 100 L70 80 Z" fill="url(#kineticGrad)" stroke="#0A0A0A" strokeWidth="0.75" />
//             <path d="M190 100 L130 120 L120 100 L130 80 Z" fill="url(#kineticGrad)" stroke="#0A0A0A" strokeWidth="0.75" />
//             <circle cx="100" cy="100" r="25" fill="#FAF9F6" stroke="#0A0A0A" strokeWidth="1" />
//             <polygon points="100,85 110,105 90,105" fill="#0A0A0A" />
//             <circle cx="100" cy="100" r="5" fill="#C8FF00" />
//           </svg>
//         </motion.div>
//       </div>
//       {/* Hero Content Grid */}
//       <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 flex-grow flex flex-col justify-center">
//         <div className="max-w-4xl">
//           {/* Badge */}
//           <motion.div
//             initial={{ opacity: 0, y: -10 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6 }}
//             className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#0A0A0A]/10 bg-white/50 backdrop-blur-md mb-6 md:mb-8"
//           >
//             <Sparkles className="w-4 h-4 text-[#C8FF00] fill-[#C8FF00]/20" />
//             <span className="text-xs md:text-sm font-bold tracking-wider uppercase text-[#0A0A0A]">
//               Next-Gen Growth Engine
//             </span>
//           </motion.div>
//           {/* Headline */}
//           <motion.h1
//             variants={containerVariants}
//             initial="hidden"
//             animate="visible"
//             className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight leading-[1.05] font-black uppercase text-[#0A0A0A] mb-6 md:mb-8 flex flex-col"
//           >
//             <span className="flex flex-wrap gap-x-3 md:gap-x-5 overflow-hidden">
//               {line1.split(" ").map((word, i) => (
//                 <span key={i} className="inline-block overflow-hidden py-1">
//                   <motion.span variants={wordVariants} className="inline-block">
//                     {word}
//                   </motion.span>
//                 </span>
//               ))}
//             </span>
//             <span className="flex flex-wrap gap-x-3 md:gap-x-5 overflow-hidden">
//               {line2.split(" ").map((word, i) => (
//                 <span key={i} className="inline-block overflow-hidden py-1">
//                   <motion.span
//                     variants={wordVariants}
//                     className={`inline-block ${
//                       word.includes("Leaders") ? "text-transparent stroke-text" : ""
//                     }`}
//                     style={
//                       word.includes("Leaders")
//                         ? {
//                             WebkitTextStroke: "1.5px #0A0A0A",
//                             color: "transparent",
//                           }
//                         : {}
//                     }
//                   >
//                     {word}
//                   </motion.span>
//                 </span>
//               ))}
//             </span>
//           </motion.h1>
//           {/* Subtext */}
//           <motion.p
//             variants={subtextVariants}
//             initial="hidden"
//             animate="visible"
//             className="text-lg md:text-xl lg:text-2xl text-[#0A0A0A]/70 font-medium leading-relaxed max-w-2xl mb-10 md:mb-12"
//           >
//             We deploy aggressive SEO architecture, high-efficiency paid search campaigns, and bold branding
//             to transition digital presence from survival to market dominance.
//           </motion.p>
//           {/* Action CTAs */}
//           <motion.div
//             variants={subtextVariants}
//             initial="hidden"
//             animate="visible"
//             className="flex flex-wrap gap-4 items-center"
//           >
//             <Button variant="primary" size="lg" onClick={() => handleScrollTo("#contact")}>
//               Let's Scale <ArrowRight className="w-5 h-5 ml-1 transition-transform group-hover:translate-x-1" />
//             </Button>
//             <Button variant="ghost" size="lg" onClick={() => handleScrollTo("#services")}>
//               Explore Services
//             </Button>
//           </motion.div>
//         </div>
//       </div>
//       {/* Infinite Marquee Ticker at bottom */}
//       <div className="w-full border-t border-b border-[#0A0A0A]/10 bg-white/40 py-4 md:py-6 overflow-hidden relative z-10">
//         <div className="animate-marquee whitespace-nowrap flex gap-12 select-none">
//           {/* Ticker Batch 1 */}
//           {tickerItems.map((item, idx) => (
//             <div key={`b1-${idx}`} className="flex items-center gap-4 text-sm md:text-base font-black tracking-widest text-[#0A0A0A]">
//               <span>{item}</span>
//               <span className="w-2.5 h-2.5 rounded-full bg-[#C8FF00]" />
//             </div>
//           ))}
//           {/* Ticker Batch 2 */}
//           {tickerItems.map((item, idx) => (
//             <div key={`b2-${idx}`} className="flex items-center gap-4 text-sm md:text-base font-black tracking-widest text-[#0A0A0A]">
//               <span>{item}</span>
//               <span className="w-2.5 h-2.5 rounded-full bg-[#C8FF00]" />
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   )
// }







import React from 'react'

const Hero = () => {
  return (
    <video
      className="w-full aspect-[1596/954] object-cover bg-[#FAF9F6]"
      autoPlay
      loop
      muted
      playsInline
    >
      <source src="/web-banner.mp4" type="video/mp4" />
    </video> 
  )
}

export default Hero
