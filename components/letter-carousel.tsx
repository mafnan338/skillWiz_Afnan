"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";

interface CarouselSlide {
  title: string;
  image: string;
  align: "left" | "center";
  imageClass: string;
}

const slides: CarouselSlide[] = [
  {
    title: "Skill Assessment",
    image: "/images/homepage/Carousel/Drivers License.jpg",
    align: "left",
    imageClass: "object-contain object-center",
  },
  {
    title: "Quiz Excellence",
    image: "/images/homepage/Carousel/Pick - Laptop.jpg",
    align: "left",
    imageClass: "object-contain object-center",
  },
  {
    title: "Learning Journey",
    image: "/images/homepage/Carousel/Secure Center.jpg",
    align: "left",
    imageClass: "object-contain object-center",
  },
  {
    title: "Hiring Simplified",
    image: "/images/homepage/Carousel/Skill Library.jpg",
    align: "center",
    imageClass: "object-contain object-center",
  },
];

export default function LetterCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const reduceMotion = useReducedMotion();
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startAutoplay = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (reduceMotion) return;
    timerRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
  }, [reduceMotion]);

  useEffect(() => {
    startAutoplay();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [startAutoplay]);

  const goTo = (index: number) => {
    setCurrentSlide((index + slides.length) % slides.length);
    startAutoplay();
  };

  const slide = slides[currentSlide];

  return (
    <div
      className="relative w-full overflow-hidden rounded-2xl bg-white shadow-sm"
      onMouseEnter={() => {
        if (timerRef.current) clearInterval(timerRef.current);
      }}
      onMouseLeave={startAutoplay}
    >
      <div>
        <h2
          className={`bg-gradient-to-r from-blue-700 via-slate-500 to-yellow-500 bg-clip-text px-4 pt-3 text-2xl font-extrabold leading-tight text-transparent sm:px-8 sm:pt-4 sm:text-4xl md:text-5xl ${
            slide.align === "center" ? "text-center" : "text-left"
          }`}
        >
          {slide.title}
        </h2>
        <div className="relative mx-12 mt-2 h-44 sm:mx-14 sm:h-auto sm:aspect-[7400/3224]">
          <Image
            src={slide.image}
            alt=""
            fill
            priority
            sizes="(max-width: 768px) 100vw, 1200px"
            className={slide.imageClass}
          />
        </div>
      </div>

      <button
        type="button"
        onClick={() => goTo(currentSlide - 1)}
        className="absolute left-2 top-[58%] z-20 -translate-y-1/2 rounded-full bg-white/95 p-2 shadow-md hover:bg-white sm:left-4"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-5 w-5 text-[#00418d] sm:h-6 sm:w-6" />
      </button>
      <button
        type="button"
        onClick={() => goTo(currentSlide + 1)}
        className="absolute right-2 top-[58%] z-20 -translate-y-1/2 rounded-full bg-white/95 p-2 shadow-md hover:bg-white sm:right-4"
        aria-label="Next slide"
      >
        <ChevronRight className="h-5 w-5 text-[#00418d] sm:h-6 sm:w-6" />
      </button>

      <div className="relative z-20 flex justify-center gap-2 py-3">
        {slides.map((slide, index) => (
          <button
            key={slide.title}
            type="button"
            onClick={() => goTo(index)}
            className={`h-2.5 rounded-full transition-all ${
              index === currentSlide ? "w-8 bg-[#f73e5d]" : "w-2.5 bg-[#00418d]/35"
            }`}
            aria-current={index === currentSlide ? "true" : undefined}
            aria-label={`Go to slide ${index + 1}: ${slide.title}`}
          />
        ))}
      </div>
    </div>
  );
}
