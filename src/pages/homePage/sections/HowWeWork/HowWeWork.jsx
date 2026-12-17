import React from 'react'
import "./HowWeWork.css";

export default function HowWeWork() {
    const elements = [
        {
            id: 1,
            title: "Kapcsolatfelvétel",
            description: "Vedd fel velünk a kapcsolatot, és mondd el, miben segíthetünk!"
        },
        {
            id: 2,
            title: "Felmérés és egyeztetés",
            description: "Megismerjük az igényeidet, és szükség esetén helyszíni felmérést végzünk."
        },
        {
            id: 3,
            title: "Ajánlat és időpont egyeztetés",
            description: "Személyre szabott ajánlatot készítünk, és egyeztetjük a részleteket."
        },
        {
            id: 4,
            title: "Munkavégzés",
            description: "Az egyeztetettek szerint elvégezzük a munkát, majd átadjuk a kész eredményt."
        }
    ]

    return (
        <section className='howWeWork' id='howWeWork'>

            <div className='howWeWork-topTexts'>

                <span className='section-eyeBrow'>HOGYAN DOLGOZUNK?</span>
                <h2>Munkánk folyamata</h2>
                <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit.</p>

            </div>

            <div className='howWeWork-main'>

                {elements.map((e) => (

                    <div className='howWeWork-step' key={e.id}>

                        <div className='howWeWork-step-content'>
                            <h4>{e.title}</h4>
                            <p>{e.description}</p>
                        </div>

                        <span className='howWeWork-step-number'>
                            {e.id}
                        </span>

                    </div>

                ))}







            </div>

        </section>
    )
}
