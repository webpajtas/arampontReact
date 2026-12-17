import React, { useEffect } from 'react'
import "./OurWorks.css"
import img1 from "../../../../assets/works/work1.jpeg";
import img2 from "../../../../assets/works/work2.jpeg";
import img3 from "../../../../assets/works/work3.jpeg";
import img4 from "../../../../assets/works/work4.jpeg";
import img5 from "../../../../assets/works/work5.jpeg";
import img6 from "../../../../assets/works/work6.jpeg";

const images = [
    img1, img2, img3, img4, img5, img6
]

export default function OurWorks() {
    // ------------------------------- Animáció ---------------------------------
    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('showWork');
                }
            })
        })
        const hiddenElements = document.querySelectorAll('.hiddenWork');
        hiddenElements.forEach((el) => observer.observe(el));
    }, [])


    return (
        <section className='ourWorks' id='ourWorks'>

            <svg
                className="ourWorks-topWave"
                viewBox="0 0 1440 100"
                preserveAspectRatio="none"
                aria-hidden="true"
            >
                <path
                    d="
                M0,45
                C180,5 260,5 420,38
                C560,68 650,75 790,42
                C930,10 1020,8 1160,36
                C1280,62 1360,60 1440,35
                L1440,100
                L0,100
                Z
            "
                    fill="#C2F6FF"
                />
            </svg>



            <div className='ourWorks-topTexts'>

                <span className='section-eyeBrow'>MUNKÁINK</span>
                <h2>Előző munkáinkről</h2>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elita aliquid blanditiis.</p>

            </div>

            <div className='ourWorks-imgWrapper'>

                {images.map((i, index) => (
                    <div className='ourWorks-img hiddenWork' key={index}>

                        <img src={i} alt="Munkáink" />

                    </div>
                ))}



            </div>

        </section>
    )
}
