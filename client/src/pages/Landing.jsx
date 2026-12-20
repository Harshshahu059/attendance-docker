import React from 'react'
import Navbar from '../components/landing/Navbar'
import {HeroSection} from '../components/landing/HeroSection'
import { FeaturesSection } from '../components/landing/FeaturesSection'
import { HowItWorksSection } from '../components/landing/HowItWorksSection'
import { DashboardPreviewSection } from '../components/landing/DashboardPreviewSection'
import { FeedbackSection } from '../components/landing/FeedbackSection'
import { Footer } from '../components/landing/Footer'

function Landing() {
  return (
    <div>
    <Navbar/>
    <HeroSection/>
    <FeaturesSection/>
    <HowItWorksSection/>
    <DashboardPreviewSection/>
    <FeedbackSection/>
    <Footer/>
    </div>
  )
}

export default Landing