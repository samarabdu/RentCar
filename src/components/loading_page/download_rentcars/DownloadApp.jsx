import React, { useState } from 'react'
import './DownloadApp.css'

export default function DownloadApp() {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: ''
    })

    const [submitted, setSubmitted] = useState(false)

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        
        // Validate form
        if (formData.name && formData.phone && formData.email) {
            console.log('Form submitted:', formData)
            setSubmitted(true)
            
            // Reset form after 2 seconds
            setTimeout(() => {
                setFormData({ name: '', phone: '', email: '' })
                setSubmitted(false)
            }, 2000)
        }
    }

    return (
        <section className="download-app">
            <div className="container">
                <div className="app-content">
                    <div className="app-left">
                        <h2>Download Rentcars <br /> App for <span className="highlight">FREE</span></h2>
                        <p>For faster, easier booking and exclusive deals.</p>

                        <div className="app-stores">
                            <button className="store-btn google">
                                <i className="fab fa-google"></i>
                                <div>
                                    <small>GET IT ON</small>
                                    <strong>Google Play</strong>
                                </div>
                            </button>
                            <button className="store-btn apple">
                                <i className="fab fa-apple"></i>
                                <div>
                                    <small>Download on the</small>
                                    <strong>App Store</strong>
                                </div>
                            </button>
                        </div>

                        <form className="app-form" onSubmit={handleSubmit}>
                            <input
                                type="text"
                                name="name"
                                placeholder="Name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                            <input
                                type="tel"
                                name="phone"
                                placeholder="Phone Number"
                                value={formData.phone}
                                onChange={handleChange}
                                required
                            />
                            <input
                                type="email"
                                name="email"
                                placeholder="Email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                            <button type="submit" className="btn-send">
                                {submitted ? 'Sent!' : 'Send'} {submitted && <i className="fas fa-check"></i>}
                            </button>
                        </form>

                        
                    </div>

                    <div className="app-right">
                        <img
                            src="/images/app-mockup.png"
                            alt="iPhone App Mockup"
                            className="app-mockup"
                        />
                    </div>
                </div>
            </div>
        </section>
    )
}
