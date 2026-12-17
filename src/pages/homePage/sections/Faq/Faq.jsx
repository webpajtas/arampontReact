import React, { useEffect, useState } from 'react'
import "./Faq.css";

export default function Faq() {
    const [openFaq, setOpenFaq] = useState(null);
    const [showFaq, setShowFaq] = useState(null);

    const faqQuestions = [
        {
            id: 1,
            question: "A kérdés valami asd asdasdasdasdasstb?",
            answear: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Incidunt placeat molestias suscipit. adipisicing elit. adipisicing elit."
        },
        {
            id: 2,
            question: "A kérdés valami asd stb?",
            answear: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Incidunt placeat molestias suscipit. adipisicing elit."
        },
        {
            id: 3,
            question: "A kérdéasdasdasdasds valami asd stb?",
            answear: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Incidunt placeat molestias suscipit."
        },
        {
            id: 4,
            question: "A kérdés valami asd stb?",
            answear: "Lorem ipsum dolor sit amet consectetur placeat molestias suscipit."
        }
    ]


    const setOpenCard = (id) => {
        setOpenFaq(id === openFaq ? null : id)
    }

    // ------------------------------- Animáció ---------------------------------
    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setShowFaq(true);
                    observer.unobserve(entry.target);
                }
            })
        })

        const faqContainer = document.querySelector('.faq-questions-wrapper');

        if (faqContainer) {
            observer.observe(faqContainer);
        }

        return () => {
            observer.disconnect();
        }
    }, [])

    return (
        <section className='faq' id='faq'>

            <div className='faq-topTexts'>

                <span className='section-eyeBrow'>GYAKRAN ISMÉTELT KÉRDÉSEK</span>
                <h2>Ezek a leggyakrabban kapott kérdéseink</h2>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit, Et beatae.</p>

            </div>

            <div className='faq-questions-wrapper'>

                {faqQuestions.map((faq) => (
                    <div
                        className={`faq-questionCard hiddenFaq 
                        ${openFaq === faq.id ? "faq-questionCard-open" : ""} 
                        ${showFaq ? "showFaq" : ""}`}
                        key={faq.id}
                        style={{"--faq-delay": `${faq.id*175}ms`}}>

                        <div className='faq-questionCard-header' onClick={() => setOpenCard(faq.id)}>

                            <h3>{faq.question}</h3>
                            <div className={`faq-questionCard-header-icon ${openFaq === faq.id ? "faq-questionCard-header-icon-open" : "faq-questionCard-header-icon-closed"}`}>
                                <span></span>
                                <span></span>
                            </div>

                        </div>

                        <div className='faq-questionCard-answear'>

                            <p>{faq.answear}</p>

                        </div>

                    </div>
                ))}


            </div>

        </section>
    )
}
