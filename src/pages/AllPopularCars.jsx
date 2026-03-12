import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import CarCard from '../components/loading_page/popular_rental_deals/CarCard'
import '../components/loading_page/popular_rental_deals/AllPopularCars.css'

function AllPopularCars() {

    const [cars, setCars] = useState([])
    const [loading, setLoading] = useState(true)
    const [currentPage, setCurrentPage] = useState(1)
    const [searchTerm, setSearchTerm] = useState('')
    const carsPerPage = 12

    const navigate = useNavigate()

    useEffect(() => {
        fetchAllCars()
    }, [])

    const fetchAllCars = async () => {
        try {
            setLoading(true)

            const response = await axios.get('https://myfakeapi.com/api/cars/')

            setCars(response.data.cars || [])

        } catch (error) {
            console.error('Error fetching cars:', error)
        } finally {
            setLoading(false)
        }
    }

    // فلترة السيارات بطريقة آمنة
    const filteredCars = cars.filter(car => {

        const model = car?.car_model?.toLowerCase() || ''
        const make = car?.car_make?.toLowerCase() || ''

        return (
            model.includes(searchTerm.toLowerCase()) ||
            make.includes(searchTerm.toLowerCase())
        )
    })

    const indexOfLastCar = currentPage * carsPerPage
    const indexOfFirstCar = indexOfLastCar - carsPerPage

    const currentCars = filteredCars.slice(indexOfFirstCar, indexOfLastCar)

    const totalPages = Math.ceil(filteredCars.length / carsPerPage)

    const handleSearch = (e) => {
        e.preventDefault()
        setCurrentPage(1)
    }

    const handleViewDetails = (carId) => {
        navigate(`/car-details/${carId}`)
    }

    const renderPagination = () => {

        const pageNumbers = []
        const maxPagesToShow = 5

        let startPage = Math.max(1, currentPage - Math.floor(maxPagesToShow / 2))
        let endPage = Math.min(totalPages, startPage + maxPagesToShow - 1)

        if (endPage - startPage < maxPagesToShow - 1) {
            startPage = Math.max(1, endPage - maxPagesToShow + 1)
        }

        if (startPage > 1) {
            pageNumbers.push(
                <button
                    key="prev"
                    className="pagination-btn"
                    onClick={() => setCurrentPage(currentPage - 1)}
                    disabled={currentPage === 1}
                >
                    Previous
                </button>
            )
        }

        for (let i = startPage; i <= endPage; i++) {
            pageNumbers.push(
                <button
                    key={i}
                    className={`pagination-btn ${currentPage === i ? 'active' : ''}`}
                    onClick={() => setCurrentPage(i)}
                >
                    {i}
                </button>
            )
        }

        if (endPage < totalPages) {
            pageNumbers.push(
                <button
                    key="next"
                    className="pagination-btn"
                    onClick={() => setCurrentPage(currentPage + 1)}
                    disabled={currentPage === totalPages}
                >
                    Next
                </button>
            )
        }

        return pageNumbers
    }

    return (
        <section className="all-popular-cars">

            <div className="container">

                <div className="breadcrumb">
                    <span>Home</span>
                    <span>/</span>
                    <span>Cars</span>
                </div>

                <div className="section-header">
                    <span className="badge">POPULAR RENTAL DEALS</span>
                    <h1>Most popular cars rental deals</h1>
                </div>

                <div className="search-bar">

                    <div className="search-input-wrapper">

                        <i className="fas fa-map-marker-alt location-icon"></i>

                        <input
                            type="text"
                            placeholder="Search by name"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="search-input"
                        />

                    </div>

                    <button className="btn-search" onClick={handleSearch}>
                        Search
                    </button>

                </div>

                {loading ? (

                    <div className="loading">Loading cars...</div>

                ) : (

                    <>

                        <div className="cars-grid">

                            {currentCars.map((car) => (

                                <CarCard
                                    key={car.id}
                                    car={car}
                                    onViewDetails={() => handleViewDetails(car.id)}
                                />

                            ))}

                        </div>

                        {totalPages > 1 && (

                            <div className="pagination">
                                {renderPagination()}
                            </div>

                        )}

                    </>

                )}

            </div>

        </section>
    )
}

export default AllPopularCars