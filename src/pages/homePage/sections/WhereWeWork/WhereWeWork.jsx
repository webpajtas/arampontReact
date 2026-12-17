import React from 'react'
import "./WhereWeWork.css"
import { MapPin } from 'lucide-react'
import "leaflet/dist/leaflet.css"


export default function WhereWeWork() {
    const serviceArea = [
        [48.24, 20.55],
        [48.26, 20.88],
        [48.22, 21.25],
        [48.20, 21.50],
        [48.07, 21.52],
        [47.98, 21.25],
        [47.96, 20.90],
        [48.00, 20.60],
        [48.10, 20.48]
    ]

    const cityNames = [
        {
            id: 1,
            name: "Miskolc",
            position: [48.1035, 20.7784]
        },
        {
            id: 2,
            name: "Szirmabesenyő",
            position: [48.15, 20.80]
        },
        {
            id: 3,
            name: "Felsőzsolca",
            position: [48.103, 20.86]
        },
        {
            id: 4,
            name: "Alsózsolca",
            position: [48.07, 20.88]
        },
        {
            id: 5,
            name: "Tokaj",
            position: [48.117, 21.41]
        }
    ]

    return (
        <section className='whereWeWork' id='whereWeWork'>

            <div className='whereWeWork-topTexts'>

                <span className='section-eyeBrow'>ITT VÁLLALUNK MUNKÁKAT</span>
                <h2>Ezeken a területeken dolgozunk</h2>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit dicta eius officia.</p>

            </div>

            <div className='whereWeWork-bottomContainer'>

                <div className='whereWeWork-map'>

                    <iframe
                        title="ÁramPont - Miskolc térkép"
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3160.2689282280962!2d20.786315276722316!3d48.106370353332785!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x473f601d5ad2f6cf%3A0x5474594d3660e265!2sMiskolc%20Pl%C3%A1za!5e1!3m2!1shu!2shu!4v1797487162798!5m2!1shu!2shu"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="strict-origin-when-cross-origin"
                    />

                </div>

                <div className='whereWeWork-rightSide'>

                    <div className='whereWeWork-rightSide-wrapper'>

                        {cityNames.map((c) => (
                            <div className='whereWeWork-rightSide-card'>
                                <MapPin color='var(--color-primary)' size={25} strokeWidth={2} />
                                <p>{c.name}</p>
                            </div>
                        ))}


                    </div>

                    <div className='whereWeWork-rightSide-contact'>

                        <h4>Nem tudod, hogy hozzád is kiszállunk-e? Csak nyugodtan kérdezd meg!</h4>
                        <a href="/">Kapcsolatfelvétel</a>

                    </div>

                </div>


            </div>

        </section>
    )
}
