import React from 'react'
import './Footer.css'

export default function Footer() {
    const currentYear = new Date().getFullYear()

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-section">
                        <div className="footer-logo">
                            <i className="fas fa-car logo-icon"></i>
                            <span className="logo-text">RENTCARS</span>
                        </div>
                        <div className="footer-contact">
                            <p>
                                <i className="fas fa-map-marker-alt"></i>
                                25566 Hc 1 Glenallen, Alaska, 99588, USA
                            </p>
                            <p>
                                <i className="fas fa-phone"></i>
                                +603 4784 273 12
                            </p>
                            <p>
                                <i className="fas fa-envelope"></i>
                                rentcars@gmail.com
                            </p>
                        </div>
                    </div>

                    <div className="footer-section">
                        <h4>Our Product</h4>
                        <ul>
                            <li><a href="#careers">Careers</a></li>
                            <li><a href="#car">Car</a></li>
                            <li><a href="#packages">Packages</a></li>
                            <li><a href="#features">Features</a></li>
                            <li><a href="#priceline">Priceline</a></li>
                        </ul>
                    </div>

                    <div className="footer-section">
                        <h4>Resources</h4>
                        <ul>
                            <li><a href="#download">Download</a></li>
                            <li><a href="#help">Help Centre</a></li>
                            <li><a href="#guides">Guides</a></li>
                            <li><a href="#partner">Partner Network</a></li>
                            <li><a href="#cruises">Cruises</a></li>
                            <li><a href="#developer">Developer</a></li>
                        </ul>
                    </div>

                    <div className="footer-section">
                        <h4>About Rentcars</h4>
                        <ul>
                            <li><a href="#why">Why choose us</a></li>
                            <li><a href="#story">Our Story</a></li>
                            <li><a href="#investor">Investor Relations</a></li>
                            <li><a href="#press">Press Center</a></li>
                            <li><a href="#advertise">Advertise</a></li>
                        </ul>
                    </div>

                    <div className="footer-section">
                        <h4>Follow Us</h4>
                        <div className="social-links">
                            <a href="#facebook" className="social-link" title="Facebook">
                                <i className="fab fa-facebook-f"></i>
                            </a>
                            <a href="#instagram" className="social-link" title="Instagram">
                                <i className="fab fa-instagram"></i>
                            </a>
                            <a href="#twitter" className="social-link" title="Twitter">
                                <i className="fab fa-x-twitter"></i>
                            </a>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>Copyright {currentYear} © Rentcars. All Rights Reserved</p>
                </div>
            </div>
        </footer>
    )
}
