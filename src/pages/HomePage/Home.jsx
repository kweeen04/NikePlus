import React from "react";
import HeroSection from "./HeroSection";
import Dock from "./Dock";
import Feature from "./Feature";

import InfinitiveCarousel from "./InfinitiveCarousel/page";
import ZoomParallaxPage from "./ZoomParralax/page";
import QuoteSection from "./Quote/Quote";
import TextOpacityScrollSection from "./TextOpacityScroll/page";
import CardLink from "@/components/CardLink";
import HomeProduct from "./HomeProduct"

export default function HomePage() {
  return (
    <div>
      <HeroSection />
      <Dock />
      <Feature />
      <QuoteSection />
  
      <HomeProduct />
      <ZoomParallaxPage />
      <InfinitiveCarousel />
    </div>
  );
}
