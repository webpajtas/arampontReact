import React from 'react'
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
    return (
        <section className='ourWorks'>

            <div className='ourWorks-topTexts'>

                <span className='section-eyeBrow'>MUNKÁINK?</span>
                <h2>Előző munkáinkről</h2>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elita aliquid blanditiis.</p>

            </div>

            <div className='ourWorks-imgWrapper'>

                {images.map((i, index) => (
                    <div className='ourWorks-img' key={index}>

                        <img src={i} alt="Munkáink" />

                    </div>
                ))}



            </div>

        </section>
    )
}
