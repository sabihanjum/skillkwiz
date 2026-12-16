"use client";
import Image from "next/image";
import Link from "next/link";
import AuthenticateSkillsSection from "@/components/authenticate-skills-section";
import WhyChooseSection from "@/components/why-choose-section";
import LoginSection from "@/components/login-section";
import TestimonialsSection from "@/components/testimonials-section";
import LetterCarousel from "@/components/letter-carousel";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero + Overlapping Call Center + Tag + Carousel */}
      <div className="relative">
        {/* Video Section at the top */}
        <section className="relative w-full min-h-[440px] md:min-h-[520px] text-white overflow-hidden flex items-center pb-20 md:pb-28 pt-10 md:pt-14">
          {/* Background Video */}
          <video
            className="absolute top-0 left-0 w-full h-full object-cover"
            autoPlay
            muted
            loop
            playsInline
          >
            <source src="/images/homepage/banner_video.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          <div className="absolute inset-0 bg-[#001533]/40" />

          <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
                  Assessments in Secure Centers
                </h1>
                <p className="text-base md:text-lg text-white/90 mb-6 max-w-xl">
                  The World&apos;s Largest Skill Assessment Library — authenticated testing, verified skill reports, and simplified hiring.
                </p>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center bg-[#f73e5d] text-white px-8 py-3 rounded-full font-medium hover:bg-opacity-90 transition-all shadow-md"
                >
                  Get Started
                </Link>
              </div>

              {/* Globe Image positioned to the right of the text */}
              <div className="flex justify-center items-center">
                <Image
                  src="/images/homepage/home_globe.gif"
                  alt="SkillKwiz assessment platform"
                  width={500}
                  height={360}
                  unoptimized
                  className="w-full max-w-sm md:max-w-md h-auto"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Call Center Image - Cleanly overlapping bottom edge of hero without creating giant vertical gaps */}
        <div className="relative -mt-16 sm:-mt-24 md:-mt-28 z-10 max-w-6xl mx-auto px-4">
          <Image
            src="/images/homepage/call-center.png"
            alt="Call center agents with headsets"
            width={1920}
            height={980}
            priority
            className="w-full h-auto object-contain max-h-[320px] md:max-h-[380px] mx-auto"
          />
        </div>

        {/* SkillKwiz Tag + 4-Slide Banner Carousel */}
        <div className="relative mt-4 z-10">
          <div className="bg-[#f6c648] text-[#00418d] py-3 px-6 inline-block transform skew-x-12 -ml-4 shadow-sm">
            <div className="transform -skew-x-12">
              <h2 className="text-lg sm:text-xl font-bold">
                SkillKwiz – Verified Skills, Simplified Hiring
              </h2>
            </div>
          </div>

          <div className="mt-6 mb-6">
            <LetterCarousel />
          </div>
        </div>
      </div>

      {/* Rest of the content */}
      <div className="bg-white relative z-10">
        <AuthenticateSkillsSection />
        <WhyChooseSection />
        <TestimonialsSection />
        <LoginSection />
      </div>
    </div>
  );
}
