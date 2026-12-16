"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const valueProps = [
  {
    title: "Skill Library",
    icon: "/images/homepage/books.gif",
    iconAlt: "Skill Library animation",
    description:
      "Access our extensive library of over 3,000+ skill assessments covering technical, professional, and soft skills for comprehensive candidate evaluation.",
    tiltClass: "md:-rotate-2 md:hover:rotate-0",
    delay: 0,
  },
  {
    title: "Secure Testing",
    icon: "/images/homepage/guard.gif",
    iconAlt: "Secure Testing shield animation",
    description:
      "Our testing is done in secure content-aware environments. Candidates are authenticated through multiple identification layers including facial recognition and government IDs.",
    tiltClass: "md:rotate-0",
    delay: 0.15,
  },
  {
    title: "Flexible Pricing",
    icon: "/images/homepage/dollar.gif",
    iconAlt: "Flexible Pricing animation",
    description:
      "Our pricing model is designed to scale with your needs. Pay only for what you use with our credit-based system, or choose an Enterprise plan with unlimited testing.",
    tiltClass: "md:rotate-2 md:hover:rotate-0",
    delay: 0.3,
  },
];

export default function WhyChooseSection() {
  return (
    <section className="py-12 md:py-16 text-white relative overflow-hidden bg-[#021238]">
      {/* Continuous plexus network background */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src="/images/homepage/why_choose_banner_2.png"
          alt=""
          className="w-full h-1/2 object-cover opacity-80"
          aria-hidden="true"
        />
        <img
          src="/images/homepage/why_choose_banner_2.png"
          alt=""
          className="w-full h-1/2 object-cover opacity-80 rotate-180"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#021238]/60 via-[#021238]/40 to-[#021238]/85" />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-3">
            Why Choose{" "}
            <span className="text-white">
              Skill<span className="text-[#f73e5d]">Kwiz</span>
            </span>{" "}
            ?
          </h2>
          <p className="max-w-3xl mx-auto text-sm sm:text-base text-blue-100">
            Discover our unique value propositions designed to enhance your
            recruitment strategy. Experience the difference SkillKwiz can make
            in your organization.
          </p>
        </motion.div>

        {/* 3 Cards side-by-side — zero overlapping, all animations & text clearly visible */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-12 items-stretch">
          {valueProps.map((card) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: card.delay }}
              whileHover={{ y: -8, scale: 1.02 }}
              className={`bg-white rounded-xl p-6 text-black flex flex-col items-center shadow-xl transition-transform duration-300 ${card.tiltClass}`}
            >
              <div className="w-20 h-20 bg-[#c3dfff] rounded-full flex items-center justify-center overflow-hidden mb-4 shadow-inner">
                <img
                  src={card.icon}
                  alt={card.iconAlt}
                  className="w-16 h-16 object-contain"
                />
              </div>
              <h3 className="text-[#00418d] text-xl font-bold text-center mb-3">
                {card.title}
              </h3>
              <p className="text-gray-700 text-center text-sm leading-relaxed">
                {card.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA with clearly visible globe animation */}
        <div className="relative text-center pt-4 pb-2">
          <div className="flex justify-center mb-4">
            <img
              src="/images/homepage/home_globe.gif"
              alt="Global skill assessment network"
              className="w-40 sm:w-48 h-auto opacity-90"
            />
          </div>
          <h3 className="text-2xl md:text-3xl font-bold mb-3">
            Join the Talent Revolution
          </h3>
          <p className="max-w-2xl mx-auto mb-6 text-sm sm:text-base text-blue-100">
            Take the first step towards transforming your hiring process. Make
            selections in line with our tried and tested platform.
          </p>
          <Link
            href="/services"
            className="inline-flex items-center justify-center bg-[#f7d03e] text-black px-8 py-3 rounded-md font-semibold hover:bg-[#f6c648] transition-all shadow-md"
          >
            Get Started
          </Link>
        </div>
      </div>
    </section>
  );
}
