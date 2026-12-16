import React from 'react'
import Navbar from '../../components/navbar/Navbar'
import Footer from '../../components/footer/Footer'
import Hero from './sections/Hero/Hero'
import Services from './sections/Services/Services'
import WhyUs from './sections/WhyUs/WhyUs'
import HowWeWork from './sections/HowWeWork/HowWeWork'
import OurWorks from './sections/OurWorks/OurWorks'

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


                <Footer />

            </main>

        </div>
    )
}
