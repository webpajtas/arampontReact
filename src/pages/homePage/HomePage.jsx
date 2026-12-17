import React from 'react'
import Navbar from '../../components/navbar/Navbar'
import Footer from '../../components/footer/Footer'
import Hero from './sections/Hero/Hero'
import Services from './sections/Services/Services'
import WhyUs from './sections/WhyUs/WhyUs'
import HowWeWork from './sections/HowWeWork/HowWeWork'
import OurWorks from './sections/OurWorks/OurWorks'
import WhereWeWork from './sections/WhereWeWork/WhereWeWork'
import Faq from './sections/Faq/Faq'
import OfferRequests from './sections/OfferRequests/OfferRequests'

export default function HomePage() {
    return (
        <div className='landingPage'>

            <main>

                <Navbar />

                <Hero />

                <Services />

                <WhyUs />

                <HowWeWork />

                <OurWorks />

                <WhereWeWork />

                <Faq />

                <OfferRequests />

                <Footer />

            </main>

        </div>
    )
}
