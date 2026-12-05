"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

const cards = [
  {
    title: "Skill Library",
    image: "/images/homepage/books.gif",
    text: "Our huge skill library of over 3000 skills mean you can choose a wide variety of skill sets against which to measure candidates. You can pick and choose skills and we will take care of the testing for you.",
  },
  {
    title: "Secure Testing",
    image: "/images/homepage/guard.gif",
    text: "Our testing is done in secure centers around the world. Candidates are authenticated with Government-approved identification such as passports, tax IDs, and social security numbers, which are then prominently displayed on their test reports.",
  },
  {
    title: "Flexible Pricing",
    image: "/images/homepage/dollar.gif",
    text: "We provide you with flexible pricing options. You could pay per report, or you could choose to save by subscribing to pricing plans that offer you unlimited reports.",
  },
];

export default function WhyChooseSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden py-10 text-white">
      <div className="absolute inset-0">
        <img
          src="/images/homepage/why_choose_banner_2.png"
          alt=""
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-x-0 bottom-0 flex justify-center">
          <img
            src="/images/homepage/home_globe.gif"
            alt=""
            className="w-full max-w-xl opacity-80 motion-safe:animate-float"
          />
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <h2 className="mb-2 text-center text-3xl font-bold">Why SkillKwiz?</h2>
        <p className="mx-auto mb-8 max-w-3xl text-center text-sm">
          Discover our unique value propositions designed to enhance your recruitment
          strategy. Experience the difference SkillKwiz can make for your organization.
        </p>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {cards.map((card, index) => (
            <motion.article
              key={card.title}
              className="rounded-lg bg-white p-6 text-black shadow-lg"
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
            >
              <div className="mb-4 flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-full bg-[#c3dfff]">
                  <img src={card.image} alt="" className="h-16 w-16 object-cover" />
                </div>
              </div>
              <h3 className="mb-3 text-center text-xl font-bold text-[#00418d]">{card.title}</h3>
              <p className="text-center text-sm text-gray-700">{card.text}</p>
            </motion.article>
          ))}
        </div>

        <div className="relative z-20 mt-10 text-center">
          <h3 className="mb-3 text-2xl font-bold">Join the Talent Revolution</h3>
          <p className="mx-auto mb-6 max-w-2xl text-sm">
            Take the first step towards transforming your hiring process. Make selection a
            breeze with our tried and tested platform.
          </p>
          <Link
            href="/services?mode=signup"
            className="inline-flex items-center justify-center rounded-md bg-[#f7d03e] px-8 py-3 font-medium text-black transition hover:bg-opacity-90"
          >
            Get Started
          </Link>
        </div>
      </div>
    </section>
  );
}
