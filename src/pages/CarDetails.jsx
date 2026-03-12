import React, { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import '../styles/CarDetails.css'

function CarDetails() {
    const { id } = useParams()
    const navigate = useNavigate()
    const [car, setCar] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchCarDetails()
    }, [id])

    const fetchCarDetails = async () => {
        try {
            setLoading(true)
            const response = await axios.get('https://myfakeapi.com/api/cars/')
            if (response.data.cars) {
                const carData = response.data.cars.find(c => c.id === parseInt(id))
                setCar(carData || response.data.cars[0])
            }
        } catch (error) {
            console.error('Error fetching car details:', error)
        } finally {
            setLoading(false)
        }
    }

    if (loading) {
        return <div className="car-details-loading">Loading car details...</div>
    }

    if (!car) {
        return <div className="car-details-error">Car not found</div>
    }

    return (
        <section className="car-details">
            <div className="container">
                <div className="breadcrumb-nav">
                    <Link to="/" className="breadcrumb-link">Home</Link>
                    <span>/</span>
                    <Link to="/cars" className="breadcrumb-link">Cars</Link>
                    <span>/</span>
                    <span>Car Details</span>
                    <span>/</span>
                </div>

                <div className="details-content">
                    <div className="left-section">
                        <div className="car-image-large">
                            <img 
                                src={car.image || '/images/audi-hero.png'} 
                                alt={car.name}
                                className="car-img"
                            />
                            <div className="bg-decoration-large"></div>
                        </div>
                    </div>

                    <div className="right-section">
                        <div className="section-title">
                            <span className="badge">WHY CHOOSE US</span>
                            <h1>We Offer The Best Experience With Our Rental Deals</h1>
                        </div>

                        <div className="car-details-info">
                            <div className="detail-item">
                                <i className="fas fa-users"></i>
                                <span>{car.passengers || 4} Passenger{car.passengers !== 1 ? 's' : ''}.</span>
                            </div>
                            <div className="detail-item">
                                <i className="fas fa-snowflake"></i>
                                <span>Air conditioning</span>
                            </div>
                            <div className="detail-item">
                                <i className="fas fa-cog"></i>
                                <span>{car.transmission || 'CVT'}</span>
                            </div>
                            <div className="detail-item">
                                <i className="fas fa-door-open"></i>
                                <span>{car.doors || 4} Doors</span>
                            </div>
                        </div>

                        {/* <div className="car-name-details">
                            <h2>{car.name}</h2>
                            <p className="car-description">
                                Premium luxury vehicle with advanced features and superior comfort. 
                                Experience the perfect blend of performance and elegance.
                            </p>
                        </div> */}

                        {/* <div className="pricing-section">
                            <div className="price-tag">
                                <span className="price-label">Starting from</span>
                                <span className="price-value">${car.price?.toLocaleString() || '1800'}</span>
                                <span className="price-period">/day</span>
                            </div>
                            <button className="btn-rent-now-large">
                                Rent Now <i className="fas fa-arrow-right"></i>
                            </button>
                        </div> */}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default CarDetails
