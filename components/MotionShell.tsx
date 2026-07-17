"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export default function MotionShell() {
  useGSAP(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
      gsap.fromTo(
        element,
        { y: 44 },
        {
          y: 0,
          duration: 0.95,
          ease: "power3.out",
          scrollTrigger: { trigger: element, start: "top 88%", once: true },
        },
      );
    });

    gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((element) => {
      gsap.to(element, {
        yPercent: -10,
        ease: "none",
        scrollTrigger: {
          trigger: element.parentElement,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.8,
        },
      });
    });

    const progress = document.querySelector<HTMLElement>("[data-scroll-progress]");
    if (progress) {
      gsap.to(progress, {
        scaleX: 1,
        transformOrigin: "left center",
        ease: "none",
        scrollTrigger: { start: 0, end: "max", scrub: 0.2 },
      });
    }

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const rail = document.querySelector<HTMLElement>("[data-project-rail]");
      const section = document.querySelector<HTMLElement>("[data-project-section]");
      if (!rail || !section) return;
      ScrollTrigger.create({
        trigger: section,
        start: "top top+=110",
        end: "bottom bottom-=160",
        pin: rail,
        pinSpacing: false,
      });
    });

    return () => mm.revert();
  }, []);

  return <div className="scroll-progress" data-scroll-progress aria-hidden="true" />;
}
