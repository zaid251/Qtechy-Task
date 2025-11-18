import React from 'react'
import Announcement from '../../components/Announcement'
import Navbar from '../../components/Navbar'
import Hero from '../../components/Hero'
import Features from '../../components/Features'
import Logos from '../../components/Logos'
import CardShowcase from '../../components/CardShowcase'
import Stats from '../../components/Stats'
import Testimonial from '../../components/Testimonials'
import Cta from '../../components/CTA'
import Footer from '../../components/Footer'

const LandingPage = () => {
  return (
    <div className="bg-white min-h-screen">
      <Announcement />
      <Navbar />
      <Hero />
      <Logos />
      <Features />
      <CardShowcase />
      <Stats />
      <Testimonial />
      <Cta />
      <Footer />
    </div>
  )
}

export default LandingPage
