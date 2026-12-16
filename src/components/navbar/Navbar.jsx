import React, { useState } from 'react'
import Logo from "../../assets/aramPontLogo.png";
import "./Navbar.css";
import { ChevronDown, ChevronRight, Flame } from 'lucide-react';

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [selectedMobileDropdown, setSelectedMobileDropdown] = useState(null);

    const navbarLinks = [
        {
            id: 1,
            title: "Főoldal",
            link: "/"
        },
        {
            id: 2,
            title: "Szolgáltatások",
            link: "/",
            dropDowns: [
                {
                    icon: <Flame className='navbar-dropDown-icon' strokeWidth={1.25} size={25} />,
                    title: "Asd",
                    link: "/",
                },
                {
                    icon: <Flame className='navbar-dropDown-icon' strokeWidth={1.25} size={25} />,
                    title: "Asd2",
                    link: "/",
                }
            ]
        },
        {
            id: 3,
            title: "Árak",
            link: "/"
        },
    ]

    return (
        <nav className='navbar'>


            {/* ------------------------------ Desktopos Navbar ------------------------------ */}
            <div className='navbar-logo'>
                <a href="/">
                    <img src={Logo} alt="" />
                </a>
            </div>

            <div className='navbar-links'>
                <ul className='navbar-links-ul'>
                    {navbarLinks.map((link) => (
                        <li className='navbar-links-li' key={link.id}>
                            <a href={link.link}>
                                {link.title}
                            </a>

                            {link.dropDowns && (
                                <>
                                    <ChevronDown className='navbar-dropDown-downArrow' strokeWidth={1.8} size={25} />
                                    <ul className='navbar-dropDown-ul'>
                                        {link.dropDowns.map((drops, index) => (
                                            <li className='navbar-dropDown-li' key={index}>
                                                <a href={drops.link}>
                                                    {drops.icon}
                                                    {drops.title}
                                                </a>
                                            </li>
                                        ))}
                                    </ul>
                                </>
                            )}

                        </li>
                    ))}
                </ul>
            </div>


            <div className='navbar-cta'>
                <a href="">
                    Ajánlatkérés
                </a>
            </div>


            {/* ------------------------------ Mobilos Navbar ------------------------------ */}

            {/* Hamburger Menü */}
            <div className='navbar-mobileMenu'>
                <a href="/" className='navbar-mobileMenu-logo'>
                    <img src={Logo} alt="" />
                </a>

                <button
                    type='button'
                    className={`navbar-mobileMenu-button ${menuOpen ? "navbar-mobileMenu-button-open" : ""}`}
                    onClick={() => setMenuOpen(prev => !prev)}
                    aria-label={menuOpen ? "Menü bezárása" : "Menü megnyitása"}
                    aria-expanded={menuOpen}
                    aria-controls="mobile-navigation"
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </div>

            <div className={`navbar-backdrop ${menuOpen ? "navbar-backdrop-open" : ""}`} onClick={() => setMenuOpen(false)}></div>

            {/* Mobile linkek */}
            <div id='mobile-navigation' className={`navbar-mobileLinks ${menuOpen ? "navbar-mobileLinks-open" : ""}`}>
                <ul className='navbar-mobileLinks-ul'>

                    {navbarLinks.map((link) => {
                        const hasDropdown = Boolean(link.dropDowns);
                        const isOpen = selectedMobileDropdown === link.id;

                        return (
                            <li className='navbar-mobileLinks-li' key={link.id}>

                                {hasDropdown ? (
                                    <button
                                        type='button'
                                        className='navbar-mobileLinks-button'
                                        onClick={() => setSelectedMobileDropdown(prev => prev === link.id ? null : link.id)}
                                        aria-expanded={isOpen}
                                    >
                                        {link.title}
                                        <ChevronDown className={isOpen ? "dropdown-arrow-open" : ""} size={25} color='black' strokeWidth={2.5} />
                                    </button>
                                ) : (
                                    <a href={link.link} onClick={() => setMenuOpen(false)}>
                                        {link.title}
                                        <ChevronRight size={25} color='black' strokeWidth={2.5} />
                                    </a>
                                )}




                                {hasDropdown && isOpen && (
                                    <ul className='navbar-mobileLinks-dropDown-ul'>

                                        {link.dropDowns.map((drops, index) => (
                                            <li className='navbar-mobileLinks-dropDown-li' key={index}>
                                                <a href={drops.link}>
                                                    {drops.icon}
                                                    {drops.title}
                                                </a>
                                            </li>
                                        ))}

                                    </ul>
                                )}


                            </li>
                        )


                    })}
                </ul>

                <a className='navbar-mobile-cta' href="/" onClick={() => setMenuOpen(false)}>
                    Ajánlatkérés
                </a>

            </div >




        </nav >
    )
}