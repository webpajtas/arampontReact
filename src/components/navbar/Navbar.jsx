import React, { useState } from 'react'
import Logo from "../../assets/aramPontLogo.png";
import "./Navbar.css";
import { Cable, ChevronDown, ChevronRight, CircuitBoard, Flame, Lightbulb, Network, Plug, Zap } from 'lucide-react';

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [selectedMobileDropdown, setSelectedMobileDropdown] = useState(null);


    const navbarLinks = [
        {
            id: 1,
            title: "Miért minket válassz?",
            link: "/#whyUs"
        },
        {
            id: 2,
            title: "Szolgáltatások",
            link: "/#services",
            dropDowns: [
                {
                    id: 1,
                    icon: <Zap className='navbar-dropDown-icon' />,
                    title: "Elektromos hibakeresés és javítás",
                    link: "/"
                },
                {
                    id: 2,
                    icon: <Cable className='navbar-dropDown-icon' />,
                    title: "Villamos hálózat felújítása",
                    link: "/"
                },
                {
                    id: 3,
                    icon: <Network className='navbar-dropDown-icon' />,
                    title: "Új elektromos hálózat kiépítése",
                    link: "/"
                },
                {
                    id: 4,
                    icon: <CircuitBoard className='navbar-dropDown-icon' />,
                    title: "Elosztótábla korszerűsítése",
                    link: "/"
                },
                {
                    id: 5,
                    icon: <Plug className='navbar-dropDown-icon' />,
                    title: "Kapcsolók és dugaljak szerelése",
                    link: "/"
                },
                {
                    id: 6,
                    icon: <Lightbulb className='navbar-dropDown-icon' />,
                    title: "Világítástechnika",
                    link: "/"
                }
            ]
        },
        {
            id: 3,
            title: "Munkáink",
            link: "/#ourWorks"
        },
        {
            id: 4,
            title: "Hol dolgozunk?",
            link: "/#whereWeWork"
        }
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