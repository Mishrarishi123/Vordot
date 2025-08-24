import { useRef, useEffect, useState } from "react";
import CountUp from "react-countup";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function FadeInSection() {
  const sectionRef = useRef(null);
  const [startCount, setStartCount] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;

    gsap.fromTo(
      el,
      { opacity: 0, y: 100 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
          toggleActions: "play none none none",
          onEnter: () => setStartCount(true), // CountUp trigger
        },
      }
    );
  }, []);

  return (
    <section ref={sectionRef}>
      <div
        className="py-24 bg-[#090229] px-24 
                 lg:flex lg:flex-row lg:gap-20 lg:space-x-2 lg:justify-center 
                 md:grid md:grid-cols-2 md:gap-24 md:justify-items-center md:px-24 
                 sm:grid sm:gap-10 sm:justify-items-center"
      >
        {[
          { end: 128, label: "Clients" },
          { end: 3, label: "Years" },
          { end: 1754, label: "Vulnerabilities detected" },
          { end: 1987, label: "Endpoints" },
        ].map((item, index) => (
          <div key={index} className="py-12 w-52 mb-8 bg-purple-950 rounded-md">
            <h1 className="font-medium text-6xl text-white text-center">
              {startCount ? (
                <CountUp start={0} end={item.end} duration={2.75} />
              ) : (
                "0"
              )}
            </h1>
            <p className="text-white text-center py-2 px-4">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
