import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MOBILE_CARD_WIDTH, MOBILE_CARD_HEIGHT, cardsData } from "./ScrollImageExpand";
const MobileCarousel: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null)

    const [isMobile, setIsMobile] = useState(false) // Track mobile view
  
  // Mobile carousel infinite loop setup
  useEffect(() => {
    if (!isMobile || !scrollContainerRef.current) return
    const container = scrollContainerRef.current
    const SET_WIDTH = cardsData.length * (MOBILE_CARD_WIDTH + 16)
    
    // Initial scroll to second set (middle)
    const initScroll = () => {
      container.scrollLeft = SET_WIDTH
    }
    initScroll()
    const onScroll = () => {
      if (container.scrollLeft === 0) {
        container.scrollLeft = SET_WIDTH
      } else if (container.scrollLeft >= SET_WIDTH * 2) {
        container.scrollLeft = container.scrollLeft - SET_WIDTH
      }
    }
    
    container.addEventListener('scroll', onScroll, { passive: true })
    
    // Set up GSAP animations for mobile cards
    gsap.registerPlugin(ScrollTrigger)
    const cards = gsap.utils.toArray<HTMLElement>(".mobile-card")
    const scrollTriggers: ScrollTrigger[] = []
    
    cards.forEach((card) => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: card,
          scroller: container,
          horizontal: true,
          start: "left right",
          end: "right left",
          scrub: true,
        }
      })
      scrollTriggers.push(tl.scrollTrigger as ScrollTrigger)
      
      tl.fromTo(card,
        { scale: 0.8, opacity: 0.4, rotateY: 20 },
        { scale: 1.05, opacity: 1, rotateY: 0, duration: 0.5, ease: "sine.inOut" }
      ).to(card,
        { scale: 0.8, opacity: 0.4, rotateY: -20, duration: 0.5, ease: "sine.inOut" }
      )
    })
    
    return () => {
      container.removeEventListener('scroll', onScroll)
      scrollTriggers.forEach(st => {
        if (st && typeof st.kill === 'function') {
          st.kill()
        }
      })
    }
  }, [isMobile])

   useEffect(() => {
      const updateMobile = () => setIsMobile(window.innerWidth <= 767);
      updateMobile();
      window.addEventListener('resize', updateMobile);
      return () => window.removeEventListener('resize', updateMobile);
    }, []);
  


 
  return (
        <div
              ref={scrollContainerRef}
              style={{
                paddingLeft: `calc(50vw - ${MOBILE_CARD_WIDTH / 2}px)`,
                paddingRight: `calc(50vw - ${MOBILE_CARD_WIDTH / 2}px)`,
              }}
              className="flex md:hidden w-full overflow-x-auto gap-4 py-8 snap-x snap-mandatory no-scrollbar [perspective:1000px]"
            >
              {[...cardsData, ...cardsData, ...cardsData].map((card, idx) => (
                <div
                  key={`${card.id}-${idx}`}
                  style={{
                    width: `${MOBILE_CARD_WIDTH}px`,
                    height: `${MOBILE_CARD_HEIGHT}px`,
                  }}
                  className="mobile-card shrink-0 snap-center rounded-2xl overflow-hidden shadow-lg border border-[#0A0A0A]/5 bg-[#FAF9F6] [transform-style:preserve-3d] will-change-transform"
                >
                  <div className="relative w-full h-full">
                    <Image
                      src={card.src}
                      alt={card.alt}
                      fill
                      sizes={`${MOBILE_CARD_WIDTH}px`}
                      className="object-cover pointer-events-none"
                    />
                  </div>
                </div>
              ))}
            </div>
  );
};

export default MobileCarousel;





