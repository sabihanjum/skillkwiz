"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const leftImages = [
  {
    src: "/images/homepage/skills_1.png",
    alt: "Candidate completing online skill assessment",
    delay: 0,
    offsetClass: "-translate-y-2 md:-translate-y-4",
  },
  {
    src: "/images/homepage/skills_2.png",
    alt: "Professional evaluating skill assessment metrics",
    delay: 0.4,
    offsetClass: "translate-y-2 md:translate-y-4",
  },
];

const rightImages = [
  {
    src: "/images/homepage/skills_3.png",
    alt: "Developer working on authenticated skill test",
    delay: 0.2,
    offsetClass: "-translate-y-2 md:-translate-y-4",
  },
  {
    src: "/images/homepage/skills_4.png",
    alt: "Specialist reviewing performance analytics at workstation",
    delay: 0.6,
    offsetClass: "translate-y-2 md:translate-y-4",
  },
];

export default function AuthenticateSkillsSection() {
  return (
    <section className="py-10 md:py-12 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left side animated image pair — both fully visible */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-4 items-center py-4">
            {leftImages.map((item, idx) => (
              <motion.div
                key={item.src}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className={item.offsetClass}
              >
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: item.delay,
                  }}
                  whileHover={{ scale: 1.05, y: -10 }}
                  className="relative w-full aspect-[350/500] cursor-pointer drop-shadow-md"
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    className="object-contain"
                  />
                </motion.div>
              </motion.div>
            ))}
          </div>

          {/* Center content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-4 text-center px-2 md:px-4"
          >
            <h2 className="text-3xl font-bold text-[#00418d] mb-4 leading-snug">
              Authenticate Skills,
              <br />
              Simplify Hiring
            </h2>
            <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
              SkillKwiz ensures professionals are evaluated accurately in their
              chosen fields. Our secure testing centers provide authenticated
              skill assessments, giving you instant access to verified
              reports—eliminating the need for lengthy technical interviews.
            </p>
          </motion.div>

          {/* Right side animated image pair — both fully visible */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-4 items-center py-4">
            {rightImages.map((item, idx) => (
              <motion.div
                key={item.src}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className={item.offsetClass}
              >
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: item.delay,
                  }}
                  whileHover={{ scale: 1.05, y: -10 }}
                  className="relative w-full aspect-[350/500] cursor-pointer drop-shadow-md"
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    className="object-contain"
                  />
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
