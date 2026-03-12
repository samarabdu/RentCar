import React from 'react'
import './Testimonials.css'

export default function Testimonials() {

    const testimonials = [
        {
            id: 1,
            name: 'John Wilson',
            location: 'New York, US',
            rating: 4.5,
            text: 'I feel very secure when using carellos services. Your customer care team is very enthusiastic and the driver is always on time.',
            image: '/images/testimonial-1.png'
        },
        {
            id: 2,
            name: 'Charlie Johnson',
            location: 'New York, US',
            rating: 5,
            text: 'I feel very secure when using carellos services. Your customer care team is very enthusiastic and the driver is always on time.',
            image: '/images/testimonial-2.png'
        },
        {
            id: 3,
            name: 'David Smith',
            location: 'Los Angeles, US',
            rating: 4.8,
            text: 'Excellent service and great prices! The car was clean and well-maintained. Highly recommended!',
            image: '/images/testimonial-1.png'
        }
    ]

    const renderStars = (rating) => {
        const stars = []
        const fullStars = Math.floor(rating)

        for (let i = 0; i < 5; i++) {
            stars.push(
                <i
                    key={i}
                    className={`fas fa-star star ${i < fullStars ? 'filled' : ''}`}
                ></i>
            )
        }

        return stars
    }

    return (
        <section className="testimonials">

            <div className="container">

                <div className="section-title">
                    <span className="badge">TESTIMONIALS</span>
                    <h2>What people say about us?</h2>
                </div>

                <div className="testimonials-carousel">

                    <div className="testimonials-container">

                        {testimonials.map((testimonial) => (

                            <div key={testimonial.id} className="testimonial-card">

                                <div className="testimonial-left">
                                    <img
                                        src={testimonial.image}
                                        alt={testimonial.name}
                                        className="author-image"
                                    />
                                </div>

                                <div className="testimonial-right">

                                    <div className="quote-mark">"</div>

                                    <p className="testimonial-text">
                                        {testimonial.text}
                                    </p>

                                    <div className="rating">
                                        <div className="stars">
                                            {renderStars(testimonial.rating)}
                                        </div>

                                        <span className="rating-value">
                                            {testimonial.rating} stars
                                        </span>
                                    </div>

                                    <div className="author-info">
                                        <h4>{testimonial.name}</h4>
                                        <p>{testimonial.location}</p>
                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>

                </div>

            </div>

        </section>
    )
}