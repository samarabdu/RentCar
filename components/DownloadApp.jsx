'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function DownloadApp() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Reset form
    setFormData({ name: '', phone: '', email: '' });
  };

  return (
    <section
      className="py-16 lg:py-24 relative bg-gradient-to-r from-blue-50 via-white to-blue-50 overflow-hidden"
      style={{
        backgroundImage: 'url(/images/bg-sec6.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left Content */}
          <div
            className="space-y-6"
            style={{
              animation: 'slideInFromLeft 0.8s ease-out',
            }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground leading-tight">
              Download RentCars App for{' '}
              <span className="text-primary">FREE</span>
            </h2>

            <p className="text-lg text-muted-foreground">
              For faster, easier booking and exclusive deals.
            </p>

            {/* App Store Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="px-8 py-3 bg-black text-white rounded-lg font-medium hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6 12c0-1.1.9-2 2-2s2 .9 2 2-.9 2-2 2-2-.9-2-2zm10 0c0-1.1.9-2 2-2s2 .9 2 2-.9 2-2 2-2-.9-2-2z" />
                </svg>
                Google Play
              </button>
              <button className="px-8 py-3 bg-black text-white rounded-lg font-medium hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.05 13.5c-.91 0-1.64.75-1.64 1.74s.73 1.74 1.64 1.74 1.64-.75 1.64-1.74-.73-1.74-1.64-1.74z" />
                </svg>
                App Store
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4 pt-8">
              <div>
                <input
                  type="text"
                  name="name"
                  placeholder="Name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-blue-100 rounded-lg placeholder-muted-foreground text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-blue-100 rounded-lg placeholder-muted-foreground text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-blue-100 rounded-lg placeholder-muted-foreground text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <button
                type="submit"
                className="w-full px-8 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition-opacity"
              >
                Send
              </button>
            </form>
          </div>

          {/* Right App Mockup */}
          <div
            className="relative h-96 lg:h-full flex items-center justify-center"
            style={{
              animation: 'slideInFromRight 0.8s ease-out 0.2s backwards',
            }}
          >
            <div className="relative w-full h-full max-w-sm">
              <Image
                src="/images/app-mockup.png"
                alt="RentCars App"
                fill
                className="object-contain drop-shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
