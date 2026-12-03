import React from "react";
import { BusinessRepoExperience } from "@/components/three/BusinessRepoExperience";
import { Hero } from "@/components/sections/Hero";
import { BusinessSolutions } from "@/components/sections/BusinessSolutions";
import { Industries } from "@/components/sections/Industries";
import { Services } from "@/components/sections/Services";
import { AcademicPricing } from "@/components/sections/AcademicPricing";
import { Process } from "@/components/sections/Process";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

export default function HomePage() {
  return (
    <div className="relative min-h-screen">
      {/* Persistent Full-Screen 3D Geodesic Core, Bokeh Space & Medallion Orbit */}
      <BusinessRepoExperience />

      {/* Unified Dual-Poster & Mode-Switchable Sections */}
      <Hero />
      <BusinessSolutions />
      <Industries />
      <Services />
      <AcademicPricing />
      <Process />
      <Contact />
      <Footer />
    </div>
  );
}
