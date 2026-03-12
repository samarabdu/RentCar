import React from 'react'
import './WhyChooseUs.css'

export default function WhyChooseUs() {
    const features = [
        {
            id: 1,
            title: 'Best price guaranteed',
            description: 'Find a lower price? We\'ll refund you 100% of the difference.',
            icon: 'fas fa-lock'
        },
        {
            id: 2,
            title: 'Experience driver',
            description: 'Don\'t have driver? Don\'t worry, we have many experienced driver for you.',
            icon: 'fas fa-user'
        },
        {
            id: 3,
            title: '24 hour car delivery',
            description: 'Book your car anytime and we will deliver it directly to you',
            icon: 'fas fa-box'
        },
        {
            id: 4,
            title: '24/7 technical support',
            description: 'Have a question? Contact Rentcars support any time when you have problem.',
            icon: 'fas fa-headset'
        }
    ]

    return (
        <section className="why-choose-us" id="why">
            <div className="container">
                <div className="content-wrapper">
                    <div className="left-side">
                        <div className="car-image-wrapper">
                            <img 
                                src="/images/audi-hero.png" 
                                alt="Audi Car" 
                                className="feature-car"
                            />
                            <div className="bg-decoration"></div>
                        </div>
                    </div>

                    <div className="right-side">
                        <div className="section-title">
                            <span className="badge">WHY CHOOSE US</span>
                            <h2>We offer the best experience <br /> with our rental deals</h2>
                        </div>

                        <div className="features-list">
                            {features.map((feature) => (
                                <div key={feature.id} className="feature-item">
                                    <div className="feature-icon">
                                        <i className={feature.icon}></i>
                                    </div>
                                    <div className="feature-text">
                                        <h4>{feature.title}</h4>
                                        <p>{feature.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
