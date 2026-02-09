import React from 'react'
import NavBarSection from '../components/NavBarSection'
import HeroSection from '../components/HeroSection'
import ContentSection from '../components/ContentSection'
import GallerySection from '../components/GallerySection'
import PricingSection from '../components/PricingSection'
import FeatureSectioin from '../components/FeatureSectioin'
import TeamSection from '../components/TeamSection'
import TestimonialsSection from '../components/TestimonialsSection'
import ContactSection from '../components/ContactSection'
import FooterSection from '../components/FooterSection'

const LandingPage = ({change}) => {
  return (
    <div>
      <NavBarSection change={change}/>
      <HeroSection/>
      <ContentSection/>
      <GallerySection/>
      <FeatureSectioin/>
       <PricingSection/>
       <TeamSection/>
       <TestimonialsSection/>
       <ContactSection/>
       <FooterSection/>
    </div>

  )
}

export default LandingPage
