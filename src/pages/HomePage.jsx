import React from 'react'
import Hero from '../components/loading_page/hero/Hero'
import PopularCars from '../components/loading_page/popular_rental_deals/PopularCars'
import Footer from '../components/loading_page/footer/Footer'
import HowItWorks from '../components/loading_page/how_it_works/HowItWorks'
import WhyChooseUs from '../components/loading_page/why_choose_us/WhyChooseUs'
import Testimonials from '../components/loading_page/testimonial/Testimonials'
import DownloadApp from '../components/loading_page/download_rentcars/DownloadApp'

function HomePage() {
  return (
    <main>
      <Hero />
      <PopularCars />
      <HowItWorks />
      <WhyChooseUs />
      <Testimonials />
      <DownloadApp />
       <Footer/>
    </main>
  )
}

export default HomePage
