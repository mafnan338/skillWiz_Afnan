"use client";

import AuthenticateSkillsSection from "@/components/authenticate-skills-section";
import WhyChooseSection from "@/components/why-choose-section";
import LoginSection from "@/components/login-section";
import TestimonialsSection from "@/components/testimonials-section";
import LetterCarousel from "@/components/letter-carousel";
import HomeVideo from "@/components/home-video";

export default function HomePage() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-white">
      <section className="px-4 pb-2 pt-2 sm:px-6">
        <LetterCarousel />
      </section>

      <HomeVideo />

      <AuthenticateSkillsSection />
      <WhyChooseSection />
      <TestimonialsSection />
      <LoginSection />
    </div>
  );
}
