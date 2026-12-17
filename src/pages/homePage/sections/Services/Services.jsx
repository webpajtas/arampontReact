import React, { useEffect } from 'react'
import "./Services.css";
import { Cable, ChartNoAxesColumnIncreasing, ChevronRight, CircuitBoard, Lightbulb, Network, Plug, Zap } from 'lucide-react';

export default function Services() {
    const services = [
        {
            id: 1,
            icon: <Zap />,
            title: "Elektromos hibakeresés és javítás",
            description: "Elektromos meghibásodások feltárása, áramkimaradások, zárlatok és egyéb hálózati problémák javítása.",
            link: "/"
        },
        {
            id: 2,
            icon: <Cable />,
            title: "Villamos hálózat felújítása",
            description: "Elavult elektromos vezetékek cseréje, régi hálózatok korszerűsítése és biztonságosabbá tétele.",
            link: "/"
        },
        {
            id: 3,
            icon: <Network />,
            title: "Új elektromos hálózat kiépítése",
            description: "Teljes villamos hálózat kialakítása új építésű ingatlanokban és felújítás alatt álló épületekben.",
            link: "/"
        },
        {
            id: 4,
            icon: <CircuitBoard />,
            title: "Elosztótábla korszerűsítése",
            description: "Régi elosztótáblák cseréje, új áramkörök kialakítása és korszerű védelmi eszközök telepítése.",
            link: "/"
        },
        {
            id: 5,
            icon: <Plug />,
            title: "Kapcsolók és dugaljak szerelése",
            description: "Konnektorok, kapcsolók és egyéb elektromos szerelvények telepítése, cseréje és áthelyezése.",
            link: "/"
        },
        {
            id: 6,
            icon: <Lightbulb />,
            title: "Világítástechnika",
            description: "Beltéri és kültéri világítás kialakítása, lámpatestek telepítése és meglévő világítási rendszerek korszerűsítése.",
            link: "/"
        }
    ]

    // ------------------------------- Animáció ---------------------------------
    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('showService');
                }
            })
        })
        const hiddenElements = document.querySelectorAll('.hiddenService');
        hiddenElements.forEach((el) => observer.observe(el));
    }, [])

    return (
        <section className='services' id='services'>

            <div className='services-topText'>

                <span className='section-eyeBrow'>MILYEN MUNKÁKAT VÁLLALUNK?</span>
                <h2>Szolgáltatásaink</h2>
                <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Tempore perspiciatis voluptatum.</p>

            </div>

            <div className='services-wrapper'>

                {services.map((s) => (
                    <div className='services-card hiddenService' style={{'--services-delay': `${s.id*150}ms`}} key={s.id}>

                        {s.icon}

                        <div className='services-card-texts'>

                            <h3>{s.title}</h3>
                            <p>{s.description}</p>

                        </div>

                        <a className='services-card-button' href={s.link}>
                            Tovább
                            <ChevronRight size={22} />
                        </a>

                    </div>
                ))}


            </div>

        </section>
    )
}
