import AboutMe from '@/component/font-end/home/AboutMe'
import ContactSection from '@/component/font-end/home/ContactSection'
import HeroSection from '@/component/font-end/home/HeroSection'
import ProjectSection from '@/component/font-end/home/ProjectSection'
import SkillsSection from '@/component/font-end/home/SkillsSection'
import SliderText from '@/component/slider-text/SliderText'
import React from 'react'

export default function Home() {
  return (
    <>
      <HeroSection />
      <SliderText />
      <AboutMe />
      <SkillsSection />
      <ProjectSection />
      <ContactSection />
    </>
  )
}
