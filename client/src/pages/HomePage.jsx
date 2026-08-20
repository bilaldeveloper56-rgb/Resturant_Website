import React from 'react';
import { HeroSection } from '../components/home/HeroSection';
import { FeaturedSection } from '../components/home/FeaturedSection';
import { CategoryGrid } from '../components/home/CategoryGrid';
import { WhyChooseUs } from '../components/home/WhyChooseUs';
import { GallerySnippet } from '../components/home/GallerySnippet';
import { LocationSnippet } from '../components/home/LocationSnippet';
import { CallToAction } from '../components/home/CallToAction';

export const HomePage = () => {
  return (
    <div className="space-y-0">
      <HeroSection />
      <FeaturedSection />
      <CategoryGrid />
      <WhyChooseUs />
      <GallerySnippet />
      <LocationSnippet />
      <CallToAction />
    </div>
  );
};
