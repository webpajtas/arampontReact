import React from 'react'
import Logo from "../../assets/aramPontLogo.png";
import "./Footer.css";
import { Mail, MessageCircleMore, Phone } from 'lucide-react';

export default function Footer({ setShowCookieSettings }) {

    return (
        <footer className='footer'>

            {/* -------- Footer alsó része -------- */}
            <div className='footer-top'>
                {/* --- Bal oldali logo oldal --- */}
                <div className='footer-logoSide'>
                    <div className='footer-logoSide-logoText'>
                        <img src={Logo} alt="CÉGLOGÓ" />
                        <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. At nihil neque obcaecati, totam iure sit veniam.</p>
                    </div>

                    <div className='footer-logoSide-social'>
                        <a href="">
                            <MessageCircleMore color='black' size={25} strokeWidth={2} />
                        </a>

                        <a href="">
                            <MessageCircleMore color='black' size={25} strokeWidth={2} />
                        </a>

                        <a href="">
                            <MessageCircleMore color='black' size={25} strokeWidth={2} />
                        </a>
                    </div>
                </div>

                {/* --- Első oszlop --- */}
                <div className='footer-column'>

                    <h2>Szolgáltatások</h2>
                    <div className='footer-column-links'>
                        <a href="">Elektromos hibakeresés és javítás</a>
                        <a href="">Villamos hálózat felújítása</a>
                        <a href="">Új elektromos hálózat kiépítése</a>
                        <a href="">Elosztótábla korszerűsítése</a>
                        <a href="">Kapcsolók és dugaljak szerelése</a>
                        <a href="">Világítástechnika</a>
                    </div>

                </div>


                {/* --- Második oszlop --- */}
                <div className='footer-column'>

                    <h2>Gyorslinkek</h2>
                    <div className='footer-column-links'>
                        <a href="#services">Szolgáltatások</a>
                        <a href="#whyUs">Miért minket válassz?</a>
                        <a href="#howWeWork">Munka folyamata</a>
                        <a href="#ourWorks">Munkáink</a>
                        <a href="#whereWeWork">Itt vállalunk munkát</a>
                        <a href="#faq">Gyakran ismételt kérdések</a>
                        <a href="#offerRequest">Ajánlatkérés</a>
                    </div>

                </div>

                {/* --- Harmadik oszlop --- */}
                <div className='footer-column'>

                    <h2>Itt dolgozunk</h2>
                    <div className='footer-column-links'>
                        <a href="">Villanyszerelés Miskolc</a>
                        <a href="">Villanyszerelés Kazincbarcika</a>
                        <a href="">Villanyszerelés Sajószentpéter</a>
                        <a href="">Villanyszerelés Szirmabesenyő</a>
                        <a href="">Villanyszerelés Felsőzsolca</a>
                    </div>

                </div>

                {/* --- Kapcsolati oszlop --- */}
                <div className='footer-contact-column'>

                    <h2>Kapcsolatok</h2>
                    <div className='footer-column-contacts'>
                        <div className='footer-column-contact'>

                            <Phone />
                            <a href="">+36 30 827 6234</a>

                        </div>

                        <div className='footer-column-contact'>

                            <Mail />
                            <a href="">info@teszt.hu</a>

                        </div>

                    </div>

                </div>
            </div>


            {/* -------- Footer alsó része -------- */}
            <div className='footer-bottom'>
                <p>Copyright by ...</p>
                <div className='footer-privacys'>
                    <button onClick={setShowCookieSettings}>Süti beállitások</button>
                    <a href="">Adatkezelési tájékoztató</a>
                    <a href="">ÁSZF</a>
                </div>
            </div>

        </footer>
    )
}
