import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { WhatWeDo } from "@/components/home/WhatWeDo";
import { AboutSection } from "@/components/home/AboutSection";
import { SolutionsSection } from "@/components/home/SolutionsSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { ProductsSection } from "@/components/home/ProductsSection";
import { WhyUltroniqSection } from "@/components/home/WhyUltroniqSection";
import { ContactCTA } from "@/components/home/ContactCTA";

export const metadata: Metadata = {
  title: "Enterprise IT Lifecycle Partner | Ultroniq IT Solution",
  description:
    "We take the headache. You take hold of your business. The technology lifecycle partner for enterprises, PSUs, and government bodies worldwide.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhatWeDo />
      <AboutSection />
      <SolutionsSection />
      <ServicesSection />
      <ProductsSection />
      <WhyUltroniqSection />
      <ContactCTA />
    </>
  );
}
