import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import car from "./assets/car.jpeg"

gsap.registerPlugin(ScrollTrigger)

export default function Hero() {
  const sectionRef = useRef(null)
  const carRef = useRef(null)
  const greenRef = useRef(null)
  const cardsRef = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {

      const travel = window.innerWidth * 0.7

      // Car movement
      gsap.to(carRef.current, {
        x: travel,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: true
        }
      })

      // Green strip expansion
      gsap.to(greenRef.current, {
        width: travel,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: true
        }
      })

      // Cards animation
      cardsRef.current.forEach((card, index) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: `top+=${400 + index * 120} center`,
              toggleActions: "play none none reverse"
            }
          }
        )
      })

    }, sectionRef)


    return () => ctx.revert()
  }, [])

  return (
    // 👇 Parent section gives scroll space
    <section ref={sectionRef} className="relative h-[200vh] bg-white">

      {/* 👇 Sticky container locks hero visually */}
      <div className="sticky top-0 h-screen overflow-hidden">

        {/* BLACK PATH */}
        <div className="absolute top-1/2 left-0 w-full h-48 bg-black -translate-y-1/2 z-10" />

        {/* GREEN STRIP */}
        <div
          ref={greenRef}
          className="absolute top-1/2 left-0 h-48 bg-green-500 -translate-y-1/2 z-20"
          style={{ width: 0 }}
        />

        {/* TEXT */}
        <h1
          className="absolute top-1/2 left-1/2 
                     -translate-x-1/2 -translate-y-1/2
                     font-bold text-black whitespace-nowrap z-30"
          style={{
            fontSize: "clamp(4rem, 10vw, 9rem)",
            letterSpacing: "0.05em"
          }}
        >
          WELCOME ITZFIZZ
        </h1>

        {/* CAR */}
        <img
          ref={carRef}
          src={car}
          alt="car"
          className="absolute top-1/2 left-0 
                     h-40 -translate-y-1/2 
                     z-40 object-contain"
        />

        {/* ===== TOP CARDS ===== */}
        <div className="absolute right-20 top-16 flex gap-8 z-50">
          {[0, 1].map((i) => (
            <div
              key={i}
              ref={el => cardsRef.current[i] = el}
              className={`w-72 h-32 p-6 rounded-xl shadow-xl text-center ${i === 0 ? "bg-yellow-400" : "bg-gray-900 text-white"
                }`}
            >
              <h3 className="text-4xl font-bold">
                {i === 0 ? "58%" : "27%"}
              </h3><br/>
              <p className="text-md mt-2">
                Increase in pick up point use
              </p>
            </div>
          ))}
        </div>

        {/* ===== BOTTOM CARDS ===== */}
        <div className="absolute right-20 bottom-16 flex gap-8 z-50">
          {[2, 3].map((i) => (
            <div
              key={i}
              ref={el => cardsRef.current[i] = el}
              className={`w-72 h-32 p-6 rounded-xl shadow-xl text-center ${i === 2 ? "bg-blue-500 text-white" : "bg-orange-500 text-white"
                }`}
            >
              <h3 className="text-4xl font-bold">
                {i === 2 ? "23%" : "40%"}
              </h3><br/>
              <p className="text-md mt-2">
                Decreased in customer phone calls
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}