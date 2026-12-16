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

                    <h2>Oldalak</h2>
                    <div className='footer-column-links'>
                        <a href="">Aloldal egy</a>
                        <a href="">Aloldal kettő</a>
                        <a href="">Aloldal három</a>
                        <a href="">Aloldal négy</a>
                        <a href="">Aloldal öt</a>
                    </div>

                </div>


                {/* --- Második oszlop --- */}
                <div className='footer-column'>

                    <h2>Oldalak 2</h2>
                    <div className='footer-column-links'>
                        <a href="">Aloldal egy</a>
                        <a href="">Aloldal kettő</a>
                        <a href="">Aloldal három</a>
                        <a href="">Aloldal négy</a>
                        <a href="">Aloldal öt</a>
                    </div>

                </div>

                {/* --- Harmadik oszlop --- */}
                <div className='footer-column'>

                    <h2>Oldalak 3</h2>
                    <div className='footer-column-links'>
                        <a href="">Aloldal egy</a>
                        <a href="">Aloldal kettő</a>
                        <a href="">Aloldal három</a>
                        <a href="">Aloldal négy</a>
                        <a href="">Aloldal öt</a>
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
