"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

const photos = [
  {
    src: "/images/homepage/skills_2.png",
    alt: "Professional in a technology workplace",
    className: "absolute left-0 top-0 z-10 w-[78%] -rotate-6",
  },
  {
    src: "/images/homepage/skills_5.png",
    alt: "Professional reviewing work on a tablet",
    className: "absolute bottom-0 left-[12%] w-[78%] rotate-3",
  },
  {
    src: "/images/homepage/skills_3.png",
    alt: "Professional at a workstation",
    className: "absolute right-0 top-0 z-10 w-[78%] rotate-6",
  },
  {
    src: "/images/homepage/skills_4.png",
    alt: "Business professional looking at a digital interface",
    className: "absolute bottom-0 right-[12%] w-[78%] -rotate-3",
  },
];

export default function AuthenticateSkillsSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="bg-white py-10">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          <div className="relative h-[340px] w-full md:h-[420px] md:w-1/3">
            {photos.slice(0, 2).map((photo, index) => (
              <motion.div
                key={photo.src}
                className={photo.className}
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={350}
                  height={500}
                  className="h-[220px] w-full rounded-lg object-cover md:h-[260px]"
                />
              </motion.div>
            ))}
          </div>

          <div className="z-20 my-4 w-full text-center md:my-0 md:w-1/3">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-[#f73e5d]">
              The World’s Largest Skill Assessment Library
            </p>
            <h2 className="mb-4 text-3xl font-bold text-[#00418d]">What is SkillKwiz?</h2>
            <p className="text-gray-700">
              SkillKwiz seeks to benchmark people’s skills in their chosen profession. We
              conduct skill testing in secure centers with candidate authentication. The skill
              reports will be available to you, so you no longer have to conduct technical
              interviews. If the skill report for your prospective employee is already
              available, you will get access to it. Otherwise, you could authorize the
              individual to undertake a test with us.
            </p>
          </div>

          <div className="relative h-[340px] w-full md:h-[420px] md:w-1/3">
            {photos.slice(2).map((photo, index) => (
              <motion.div
                key={photo.src}
                className={photo.className}
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={350}
                  height={500}
                  className="h-[220px] w-full rounded-lg object-cover md:h-[260px]"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
