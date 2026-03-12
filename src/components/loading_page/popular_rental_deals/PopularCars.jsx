import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import CarCard from './CarCard'
import './PopularCars.css'

export default function PopularCars() {
    const [cars, setCars] = useState([])
    const [filteredCars, setFilteredCars] = useState([])
    const [searchTerm, setSearchTerm] = useState('')
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        fetchCars()
    }, [])

    const fetchCars = async () => {
        try {
            setLoading(true)
            const response = await axios.get('https://myfakeapi.com/api/cars/')
            
            if (response.data && response.data.cars) {
                // Get top 4 most popular cars
                const topCars = response.data.cars.slice(0, 4)
                setCars(topCars)
                setFilteredCars(topCars)
            }
            setError(null)
        } catch (err) {
            console.error('Error fetching cars:', err)
            setError('Failed to load cars. Please try again later.')
            // Fallback data
            const fallbackCars = [
                {
                    id: 1,
                    name: 'Jaguar XE L P250',
                    model: 'Jaguar XE',
                    image: '/images/audi-hero.png',
                    price: 1800,
                    rating: 4.8,
                    reviews: 2436,
                    passengers: 4,
                    transmission: 'Auto',
                    airCondition: true,
                    doors: 4
                },
                {
                    id: 2,
                    name: 'Audi R8',
                    model: 'Audi R8',
                    image: '/images/porsche.png',
                    price: 2100,
                    rating: 4.6,
                    reviews: 1200,
                    passengers: 2,
                    transmission: 'Auto',
                    airCondition: true,
                    doors: 2
                },
                {
                    id: 3,
                    name: 'BMW M3',
                    model: 'BMW M3',
                    image: '/images/porsche.png',
                    price: 1600,
                    rating: 4.5,
                    reviews: 2036,
                    passengers: 4,
                    transmission: 'Auto',
                    airCondition: true,
                    doors: 4
                },
                {
                    id: 4,
                    name: 'Lamborghini Huracan',
                    model: 'Lamborghini',
                    image: '/images/porsche.png',
                    price: 2300,
                    rating: 4.3,
                    reviews: 1250,
                    passengers: 2,
                    transmission: 'Auto',
                    airCondition: true,
                    doors: 2
                }
            ]
            setCars(fallbackCars)
            setFilteredCars(fallbackCars)
        } finally {
            setLoading(false)
        }
    }

    const handleSearch = (e) => {
        const term = e.target.value.toLowerCase()
        setSearchTerm(term)
        
        if (term === '') {
            setFilteredCars(cars)
        } else {
            const filtered = cars.filter(car =>
                car.name.toLowerCase().includes(term) ||
                car.model.toLowerCase().includes(term)
            )
            setFilteredCars(filtered)
        }
    }

    return (
        <section className="popular-cars" id="popular">
            <div className="container">
                <div className="search-bar">
                    <div className="search-input-wrapper">
                        {/* <i className="fas fa-map-marker-alt location-icon"></i> */}
                        <input
                            type="text"
                            placeholder="Search by name"
                            value={searchTerm}
                            onChange={handleSearch}
                            className="search-input"
                        />
                    </div>
                    <button className="btn-search">Search</button>
                </div>

                <div className="section-title">
                    <span className="badge">POPULAR RENTAL DEALS</span>
                    <h2>Most popular cars rental deals</h2>
                </div>

                {loading ? (
                    <div className="loading">Loading cars...</div>
                ) : error ? (
                    <div className="error">{error}</div>
                ) : (
                    <>
                        <div className="cars-grid">
                            {filteredCars.map((car) => (
                                <CarCard key={car.id} car={car} />
                            ))}
                        </div>

                        {filteredCars.length === 0 && (
                            <div className="no-results">
                                No cars found matching your search.
                            </div>
                        )}

                        <div className="show-all">
                            <Link to="/cars">Show all vehicles <i className="fas fa-arrow-right"></i></Link>
                        </div>
                    </>
                )}
            </div>
        </section>
    )
}
