import React from 'react'
import './CarCard.css'

import car1 from '../../../assets/car1.png'
import car2 from '../../../assets/car2.png'
import car3 from '../../../assets/car3.png'

export default function CarCard({ car, onViewDetails }) {

    const carImages = [
        car1,
        car2,
        car3
    ]

    const renderStars = (rating) => {
        const stars = []
        const fullStars = Math.floor(rating)
        
        for (let i = 0; i < 5; i++) {
            stars.push(
                <span key={i} className={`star ${i < fullStars ? 'filled' : ''}`}>
                    ★
                </span>
            )
        }
        return stars
    }

    const imageSrc = carImages[car.id % carImages.length]

    return (
        <div className="car-card">
            <div className="car-image-container">
                <img 
                    src={imageSrc}
                    alt={car.name}
                    className="car-image"
                />
            </div>

            <div className="car-info">
                <h3 className="car-model">{car.model || car.name}</h3>

                <div className="rating">
                    <div className="stars">
                        {renderStars(car.rating || 4.5)}
                    </div>
                    <span className="rating-value">{car.rating || 4.5}</span>
                    <span className="reviews">({car.reviews?.toLocaleString() || '0'} reviews)</span>
                </div>

                <div className="features">
                    <div className="feature">
                        <i className="fas fa-users"></i>
                        <span>{car.passengers || 4} Passengers</span>
                    </div>
                    <div className="feature">
                        <i className="fas fa-cog"></i>
                        <span>{car.transmission || 'Auto'}</span>
                    </div>
                    <div className="feature">
                        <i className="fas fa-snowflake"></i>
                        <span>Air Conditioning</span>
                    </div>
                    <div className="feature">
                        <i className="fas fa-door-open"></i>
                        <span>{car.doors || 4} Doors</span>
                    </div>
                </div>

                <div className="price-section">
                    <span className="label">Price</span>
                    <span className="price">
                        ${car.price?.toLocaleString() || '1800'}
                        <span className="period">/day</span>
                    </span>
                </div>

                <button className="btn-view-details" onClick={onViewDetails}>
                    View Details <i className="fas fa-arrow-right"></i>
                </button>
            </div>
        </div>
    )
}