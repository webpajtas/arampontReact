import React, { useEffect } from 'react'
import CountUp from 'react-countup'
import "./Hero.css"
import heroImg from "../../../../assets/heroImg.png"
import { Phone } from 'lucide-react'

export default function Hero() {
    const lineCards = [
        {
            id: 1,
            icon: <Phone size={45} strokeWidth={2} color='black' />,
            title: "Eddigi munkáink",
            description: "300"
        },
        {
            id: 2,
            icon: <Phone size={45} strokeWidth={2} color='black' />,
            title: "Értékelésünk",
            description: "4.9",
            decimals: 1
        },
        {
            id: 3,
            icon: <Phone size={45} strokeWidth={2} color='black' />,
            title: "Ezóta dolgozunk",
            description: "2009"
        }
    ]

    // ------------------------------- Animáció ---------------------------------
    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('showHero');
                }
            })
        })
        const hiddenElements = document.querySelectorAll('.hiddenHero');
        hiddenElements.forEach((el) => observer.observe(el));
    }, [])

    return (
        <section className='hero' id='hero'>

            <div className='heroMainWrapper'>

                <div className='hero-bgImg'>

                    <img src={heroImg} alt="" />

                </div>

                <div className='hero-textSide'>

                    <h1 className='hiddenHero'>Legyen kész még <b>ma</b> a <b>weboldalad</b>!</h1>
                    <p className='hiddenHero'>Lorem ipsum dolor sit amet consectetur adipisicing elit Sequi delectus.</p>

                    <div className='hero-textSide-cta'>

                        <a className='heroTextSide-ctaFirst' href="#offerRequest">
                            Ingyenes ajánlatkérés
                        </a>

                        <a className='heroTextSide-ctaSecond' href="#ourWorks">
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
                            <p>
                                <CountUp
                                    start={0}
                                    end={l.description}
                                    duration={1.4}
                                    decimals={l.decimals ?? 0}
                                    decimal='.'
                                    useGrouping={false}
                                    enableScrollSpy
                                    scrollSpyOnce
                                />
                            </p>
                            <h3>
                                {l.title}
                            </h3>
                        </div>

                    </div>
                ))}

            </div>



        </section>
    )
}