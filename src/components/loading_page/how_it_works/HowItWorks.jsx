import React from 'react'
import './HowItWorks.css'

// استيراد الصور من مجلد src/assets
import acLogo from '../../../assets/ac.png'
import jaguarLogo from '../../../assets/jaguar.png'
import nissanLogo from '../../../assets/nissan.png'
import volvoLogo from '../../../assets/volvo.png'
import audiLogo from '../../../assets/audi.png'

export default function HowItWorks() {
    const steps = [
        {
            id: 1,
            title: 'Choose location',
            description: 'Choose your and find your best car',
            icon: 'fas fa-shield-alt'
        },
        {
            id: 2,
            title: 'Pick-up date',
            description: 'Select your pick up date and time to book your car',
            icon: 'fas fa-calendar-alt'
        },
        {
            id: 3,
            title: 'Book your car',
            description: 'Book your car and we will deliver it directly to you',
            icon: 'fas fa-car'
        }
    ]

    const brands = [
        { name: 'Honda', logo: acLogo },
        { name: 'Jaguar', logo: jaguarLogo },
        { name: 'Nissan', logo: nissanLogo },
        { name: 'Volvo', logo: volvoLogo },
        { name: 'Audi', logo: audiLogo },
        { name: 'AC', logo: acLogo }
    ]

    return (
        <section className="how-it-works" id="how">
            <div className="container">
                <div className="section-title">
                    <span className="badge">HOW IT WORK</span>
                    <h2>Rent with following 3 working steps</h2>
                </div>

                <div className="steps-grid">
                    {steps.map((step) => (
                        <div key={step.id} className="step-card">
                            <div className="step-icon">
                                <i className={step.icon}></i>
                            </div>
                            <h3>{step.title}</h3>
                            <p>{step.description}</p>
                        </div>
                    ))}
                </div>

                <div className="brands-section">
                    <div className="brands-carousel">
                        <div className="brands-track">
                            {brands.concat(brands).map((brand, index) => (
                                <div key={index} className="brand-logo">
                                    <img src={brand.logo} alt={brand.name} />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}