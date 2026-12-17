import React, { useState } from 'react'
import "./OfferRequests.css"
import { Mail, Phone } from 'lucide-react'

export default function OfferRequests({ addToast }) {
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [message, setMessage] = useState("");
    const [choice1, setChoice1] = useState(null);
    // const [choice2, setChoice2] = useState(null);

    const contacts = [
        {
            id: 1,
            icon: <Phone color='var(--color-primary)' size={30} strokeWidth={1.8} />,
            title: "Telefon",
            content: "06308571237"
        },
        {
            id: 2,
            icon: <Mail color='var(--color-primary)' size={30} strokeWidth={1.8} />,
            title: "E-mail",
            content: "info@teszt.hu"
        }
    ]

    const onSubmit = (e) => {
        e.preventDefault();

        fetch("http://localhost/sablonok/offerRequests/postOfferRequest.php", {
            method: "POST",
            credentials: "include",
            headers: {
                "Content-Type" : "application/json"
            },
            body: JSON.stringify({
                fullName: fullName,
                email: email,
                phone: phone,
                message: message
            })
        })
        .then((res) => res.json())
        .then((data) => {
            if (data.success) {
                addToast("success", data.success)
                setFullName(""); setEmail(""); setPhone(""); setMessage("");
            }
            else if (data.error) {
                addToast("error", data.error);
            }
        })
    }

    return (
        <section className='offerRequest' id='offerRequest'>

            <div className='offerRequest-contacts'>

                <span className='section-eyeBrow'>AJÁNLATKÉRÉS</span>

                <div className='offerRequest-contacts-text'>

                    <h2>Kérj <b>ingyenes árajánlatot</b> akár <b>2 perc</b> alatt.</h2>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit dolores.</p>

                </div>

                <div className='offerRequest-contacts-cardWrapper'>

                    {contacts.map((c) => (
                        <div key={c.id} className='offerRequest-contacts-card'>

                            {c.icon}
                            <div>
                                <h4>{c.title}</h4>
                                <p>{c.content}</p>
                            </div>

                        </div>
                    ))}

                </div>

            </div>

            <div className='offerRequest-form'>

                <div className='offerRequest-form-topTexts'>

                    <h3>Ajánlatkérés</h3>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>

                </div>

                <form onSubmit={onSubmit}>

                    {/* -- Első input -- */}
                    <div className='offerRequest-form-item'>
                        <label htmlFor="">Teljes név</label>
                        <input
                            type="text"
                            placeholder='pl.: Teszt János'
                            onChange={(e) => setFullName(e.target.value)}
                            value={fullName}
                        />
                    </div>

                    {/* -- Második input -- */}
                    <div className='offerRequest-form-item'>
                        <label htmlFor="">Email cim</label>
                        <input type="email" placeholder='pl.: tesztjanos@gmail.com' onChange={(e) => setEmail(e.target.value)} value={email}/>
                    </div>

                    {/* -- Harmadik input -- */}
                    <div className='offerRequest-form-item'>
                        <label htmlFor="">Telefonszám</label>
                        <input type="text" placeholder='pl.: 06301234567' onChange={(e) => setPhone(e.target.value)} value={phone} />
                    </div>

                    {/* -- Negyedik input legördülős -- */}
                    <div className='offerRequest-form-item'>
                        <label htmlFor="">Szolgáltatás</label>
                        <select name="" id="" onChange={(e) => setChoice1(e.target.value)} value={choice1}>
                            <option value="">Válassz egy szolgáltatást!</option>
                            <option value="">1</option>
                            <option value="">2</option>
                            <option value="">3</option>
                        </select>
                    </div>

                    {/* -- Ötödik input -- */}
                    <div className='offerRequest-form-item messageBox'>
                        <label htmlFor="">Üzenet</label>
                        <input type="text" placeholder='Kérjük írja le nekünk, hogy miben tudunk segíteni.. ' onChange={(e) => setMessage(e.target.value)} value={message} />
                    </div>



                    {/* -- Hatodik input legördülős -- */}
                    {/* <div className='offerRequest-form-item'>
                        <label htmlFor="">Valami</label>
                        <select name="" id="" onChange={(e) => setChoice2(e.target.value)} value={choice2}>
                            <option value="">Válassz egyet!</option>
                            <option value="">1</option>
                            <option value="">2</option>
                            <option value="">3</option>
                        </select>
                    </div> */}

                    {/* -- Elküldés gomb -- */}
                    <button type='submit'>Ajánlatkérés elküldése</button>

                </form>

            </div>

        </section>
    )
}
