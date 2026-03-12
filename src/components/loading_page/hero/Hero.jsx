import React from "react";
import "./Hero.css";
import car from "../../../assets/car.png";      // صورة العربية
import bg from "../../../assets/hero-bg.png";  // خلفية نصف شفافة
import logo from "../../../assets/logo.png";   // لوجو الموقع

export default function Hero() {
  return (
    <section className="hero" id="home">
      {/* HEADER */}

      <header className="header">
        <div className="logo">
          <img src={logo} alt="logo" />
          {/* <span>RENTCARS</span> */}
        </div>

        <nav className="nav">
          <a href="#">Become a renter</a>
          <a href="#">Rental deals</a>
          <a href="#how">How it work</a>
          <a href="#why">Why choose us</a>
        </nav>

        <div className="auth">
          <a className="signin">Sign in</a>
          <button className="signup">Sign up</button>
        </div>

      {/* Hamburger Menu (Mobile) */}

        <div className="menu-toggle">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </header>


      {/* HERO CONTENT */}
      <div className="hero-container">
        {/* LEFT */}
        <div className="hero-text">
          <h1>
            Find, book and <br />
            rent a car <span className="blue">Easily</span>
          </h1>
          <p>
            Get a car wherever and whenever you need it
            with your IOS and Android device.
          </p>

          <div className="store-buttons">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
              alt="Google Play"
            />
            <img
              src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
              alt="App Store"
            />
          </div>
        </div>

        {/* RIGHT */}
        <div className="hero-image">
          <img src={bg} className="hero-bg" alt="background" />
          <img src={car} className="hero-car" alt="car" />
        </div>
      </div>
    </section>
  );
}