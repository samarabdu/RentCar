'use client';

import Image from 'next/image';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen bg-gradient-to-r from-blue-50 via-white to-blue-50 flex items-center overflow-hidden">
      {/* Background vector shapes */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'url(/images/vector-bg.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 lg:py-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-screen">
          {/* Left Content */}
          <div className="relative z-10 space-y-6">
            <div
              className="inline-block"
              style={{
                animation: 'slideInFromLeft 0.8s ease-out',
              }}
            >
              <span className="inline-block px-4 py-2 bg-blue-100 text-primary text-xs font-semibold rounded-full">
                FIND & BOOK
              </span>
            </div>

            <h1
              className="text-4xl lg:text-5xl font-bold text-foreground leading-tight"
              style={{
                animation: 'slideInFromLeft 0.8s ease-out 0.1s backwards',
              }}
            >
              Find, book and rent a car{' '}
              <span className="text-primary">Easily</span>
            </h1>

            <p
              className="text-lg text-muted-foreground max-w-md"
              style={{
                animation: 'slideInFromLeft 0.8s ease-out 0.2s backwards',
              }}
            >
              Get a car wherever and whenever you need it with your iOS and Android device.
            </p>

            <div
              className="flex flex-col sm:flex-row gap-4 pt-4"
              style={{
                animation: 'slideInFromLeft 0.8s ease-out 0.3s backwards',
              }}
            >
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
          </div>

          {/* Right Car Image */}
          <div
            className="relative h-96 lg:h-full flex items-center justify-center"
            style={{
              animation: 'slideInFromRight 0.8s ease-out 0.2s backwards',
            }}
          >
            <div className="relative w-full h-full max-w-md lg:max-w-none">
              <Image
                src="/images/audi-hero.png"
                alt="Audi Car"
                fill
                className="object-contain drop-shadow-xl"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
