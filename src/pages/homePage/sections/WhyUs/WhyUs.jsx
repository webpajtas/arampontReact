import React from 'react'
import "./WhyUs.css";
import { BadgeCheck, Diamond, DraftingCompass, Handshake, MessageSquare, ShieldCheck, SlidersHorizontal } from 'lucide-react';
import house from "../../../../assets/whyUs1.jpeg"
import house2 from "../../../../assets/whyUs2.jpeg"

export default function WhyUs() {
    const firstColumn = [
        {
            id: 1,
            icon: <BadgeCheck />,
            title: "Minőségi munkavégzés",
            description: "Precíz kivitelezés, odafigyelés minden részletre."
        },
        {
            id: 2,
            icon: <SlidersHorizontal />,
            title: "Személyre szabott megoldások",
            description: "Az Ön igényeihez és ingatlana adottságaihoz igazítva."
        },
        {
            id: 3,
            icon: <Handshake />,
            title: "Megbízhatóság",
            description: "Betartott határidők és átlátható együttműködés."
        }
    ]

    const secondColumn = [
        {
            id: 1,
            icon: <DraftingCompass />,
            title: "Gondos tervezés",
            description: "Átgondolt megoldások minden munkafolyamat előtt."
        },
        {
            id: 2,
            icon: <ShieldCheck />,
            title: "Biztonság mindenekelőtt",
            description: "A biztonságos és szakszerű kivitelezés jegyében."
        },
        {
            id: 3,
            icon: <MessageSquare />,
            title: "Közvetlen kapcsolattartás",
            description: "Folyamatos tájékoztatás és személyes ügyintézés."
        }
    ]

    return (
        <section className='whyUs' id='whyUs'>

            <div className='whyUs-topTexts'>

                <span className='section-eyeBrow'>MIÉRT MINKET VÁLASSZ?</span>
                <h2>Mert számunkra a minőség az első.</h2>
                <p>Megbizható partner a tervezéstől a megvalósitásig lorem ipsum dolor sit amet.</p>

            </div>

            <div className='whyUs-main'>

                <div className='whyUs-main-firstColumn'>

                    {firstColumn.map((f) => (
                        <div className='whyUs-main-firstColumn-item' key={f.id}>

                            {f.icon}

                            <div>
                                <h4>{f.title}</h4>
                                <p>{f.description}</p>
                            </div>

                        </div>
                    ))}


                </div>

                <div className='whyUs-main-img'>

                    <img className='whyUs-main-img-top' src={house} alt="" />

                    <img className='whyUs-main-img-under' src={house2} alt="" />

                </div>

                <div className='whyUs-main-secondColumn'>

                    {secondColumn.map((s) => (
                        <div className='whyUs-main-secondColumn-item' key={s.id}>

                            {s.icon}

                            <div>
                                <h4>{s.title}</h4>
                                <p>{s.description}</p>
                            </div>

                        </div>
                    ))}

                </div>

            </div>

        </section>
    )
}
