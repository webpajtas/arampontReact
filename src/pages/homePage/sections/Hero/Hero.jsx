import React from 'react'
import "./Hero.css"
import heroImg from "../../../../assets/heroImg.png"
import { Phone } from 'lucide-react'

export default function Hero() {
    const lineCards = [
        {
            id: 1,
            icon: <Phone size={45} strokeWidth={2} color='black' />,
            title: "Eddigi munkáink",
            description: "300+"
        },
        {
            id: 2,
            icon: <Phone size={45} strokeWidth={2} color='black' />,
            title: "Értékelésünk",
            description: "4.9"
        },
        {
            id: 3,
            icon: <Phone size={45} strokeWidth={2} color='black' />,
            title: "Ezóta dolgozunk",
            description: "2009"
        }
    ]

    return (
        <section className='hero'>

            <div className='heroMainWrapper'>

                <div className='hero-bgImg'>

                    <img src={heroImg} alt="" />

                </div>

                <div className='hero-textSide'>

                    <h1>Legyen kész még <b>ma</b> a <b>weboldalad</b>!</h1>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit Sequi delectus.</p>

                    <div className='hero-textSide-cta'>

                        <a className='heroTextSide-ctaFirst' href="">
                            Ingyenes ajánlatkérés
                        </a>

                        <a className='heroTextSide-ctaSecond' href="">
                            Referenciák
                        </a>

                    </div>



                </div>

            </div>



            {/* ---------------------------- Alsó csik hero alatt ------------------------ */}
            <div className='hero-infoLine'>

                {lineCards.map((l) => (
                    <div className='hero-infoLine-card'>

                        {l.icon}

                        <div>
                            <p>{l.description}</p>
                            <h3>{l.title}</h3>
                        </div>

                    </div>
                ))}

            </div>



        </section>
    )
}