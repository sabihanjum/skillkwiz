"use client";
import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

interface CarouselSlide {
  letters: string[];
  titleFirst: string;
  titleSecond: string;
  description: string;
  backgroundImage: string;
  imageAlt: string;
}

const slides: CarouselSlide[] = [
  {
    letters: ["S", "K", "I", "L", "L"],
    titleFirst: "Skill",
    titleSecond: "Assessment",
    description:
      "Evaluate your knowledge with our comprehensive skill tests and verified identity authentication.",
    backgroundImage: "/images/homepage/Carousel/Drivers License.jpg",
    imageAlt: "Verified candidate identity documents for skill assessment",
  },
  {
    letters: ["Q", "U", "I", "Z"],
    titleFirst: "Quiz",
    titleSecond: "Excellence",
    description:
      "Interactive quizzes designed by industry experts to help you identify top talent effortlessly.",
    backgroundImage: "/images/homepage/Carousel/Pick - Laptop.jpg",
    imageAlt: "Selecting standout talent from a lineup of candidates",
  },
  {
    letters: ["L", "E", "A", "R", "N"],
    titleFirst: "Secure",
    titleSecond: "Testing Centers",
    description:
      "Proctored assessments in secure, content-aware centers with personalized performance insights.",
    backgroundImage: "/images/homepage/Carousel/Secure Center.jpg",
    imageAlt: "Candidates taking proctored assessments at secure workstations",
  },
  {
    letters: ["H", "I", "R", "E"],
    titleFirst: "Hiring",
    titleSecond: "Simplified",
    description:
      "The World's Largest Skill Assessment Library — connecting verified skills with the right opportunities.",
    backgroundImage: "/images/homepage/Carousel/Skill Library.jpg",
    imageAlt: "Tested badge and stack of skill library books with graduation cap",
  },
];

export default function LetterCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [isPaused, nextSlide]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6">
      <div
        className="relative overflow-hidden rounded-2xl bg-white shadow-lg border border-gray-100"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Sliding track */}
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {slides.map((slide, index) => (
            <div
              key={index}
              className="w-full flex-shrink-0 flex flex-col justify-between bg-white px-8 sm:px-14 pt-6 pb-10"
            >
              {/* Top Header: Letters + Properly Aligned Title & Description */}
              <div className="flex flex-col items-center text-center mb-4">
                <div className="flex justify-center items-center gap-2 sm:gap-3 mb-3">
                  {slide.letters.map((letter, letterIndex) => (
                    <div
                      key={letterIndex}
                      className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center bg-gradient-to-br from-[#00418d] to-[#0066cc] text-white text-lg sm:text-xl font-bold rounded-lg shadow-sm transform hover:scale-105 transition-transform"
                    >
                      {letter}
                    </div>
                  ))}
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold mb-1.5">
                  <span className="text-[#00418d]">{slide.titleFirst}</span>{" "}
                  <span className="text-[#e6a817]">{slide.titleSecond}</span>
                </h3>
                <p className="text-gray-600 text-sm sm:text-base max-w-2xl">
                  {slide.description}
                </p>
              </div>

              {/* Full Uncropped Banner Image */}
              <div className="relative w-full h-[200px] sm:h-[260px] md:h-[300px] flex items-center justify-center">
                <Image
                  src={slide.backgroundImage}
                  alt={slide.imageAlt}
                  fill
                  className="object-contain"
                  priority={index === 0}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Navigation buttons */}
        <button
          onClick={prevSlide}
          className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 bg-white/95 hover:bg-white p-2 sm:p-2.5 rounded-full shadow-md border border-gray-200 z-10 transition-transform hover:scale-105"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6 text-[#00418d]" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 bg-white/95 hover:bg-white p-2 sm:p-2.5 rounded-full shadow-md border border-gray-200 z-10 transition-transform hover:scale-105"
          aria-label="Next slide"
        >
          <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6 text-[#00418d]" />
        </button>

        {/* Indicators */}
        <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-2 z-10">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? "bg-[#f73e5d] w-8"
                  : "bg-gray-300 hover:bg-gray-400 w-2.5"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
