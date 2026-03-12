'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  const testimonials = [
    {
      id: 1,
      rating: 3,
      text: 'I been using your services for renting a car and your service is great. I will recommend to use your service.',
      name: 'Wilson',
      location: 'York, US',
      image: '/images/testimonial-1.png',
    },
    {
      id: 2,
      rating: 5,
      text: 'I feel very secure when using caretall\'s services. Your customer care team is very enthusiastic and the driver is always on time.',
      name: 'Charlie Johnson',
      location: 'From New York, US',
      image: '/images/testimonial-2.png',
    },
    {
      id: 3,
      rating: 5,
      text: 'Amazing experience! The booking process was smooth and the car was in perfect condition. Highly recommended!',
      name: 'Sarah Mitchell',
      location: 'Los Angeles, US',
      image: '/images/testimonial-1.png',
    },
  ];

  useEffect(() => {
    if (!autoPlay) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [autoPlay, testimonials.length]);

  const handlePrev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
    setAutoPlay(false);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    setAutoPlay(false);
  };

  return (
    <section className="py-16 lg:py-24 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 text-9xl text-blue-100 opacity-10 -mr-20">
        "
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-primary font-semibold text-sm uppercase tracking-wide mb-3">
            TESTIMONIALS
          </p>
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground">
            What people say about us?
          </h2>
        </div>

        {/* Testimonial Carousel */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          {/* Testimonial Cards */}
          <div
            className="lg:col-span-2 transition-all duration-500"
            onMouseEnter={() => setAutoPlay(false)}
            onMouseLeave={() => setAutoPlay(true)}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Current and next testimonials */}
              {[0, 1].map((offset) => {
                const index = (currentIndex + offset) % testimonials.length;
                const testimonial = testimonials[index];

                return (
                  <div
                    key={index}
                    className={`bg-white rounded-xl p-6 shadow-lg border border-border transition-all duration-500 ${
                      offset === 0 ? 'md:col-span-2 lg:col-span-1' : ''
                    }`}
                    style={{
                      animation: offset === 0 ? 'slideInFromLeft 0.6s ease-out' : 'slideInFromRight 0.6s ease-out',
                    }}
                  >
                    {/* Rating */}
                    <div className="flex gap-1 mb-3">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span
                          key={i}
                          className={`text-lg ${
                            i < testimonial.rating
                              ? 'text-yellow-400'
                              : 'text-gray-300'
                          }`}
                        >
                          ★
                        </span>
                      ))}
                    </div>

                    {/* Review Text */}
                    <p className="text-foreground mb-6 line-clamp-3">
                      "{testimonial.text}"
                    </p>

                    {/* Author Info */}
                    <div className="flex items-center gap-4 pt-4 border-t border-border">
                      <div className="relative w-12 h-12 flex-shrink-0">
                        <Image
                          src={testimonial.image}
                          alt={testimonial.name}
                          fill
                          className="rounded-full object-cover"
                        />
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">
                          {testimonial.name}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {testimonial.location}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Controls */}
          <div className="flex flex-col items-center gap-6 lg:col-span-1">
            {/* Navigation Buttons */}
            <div className="flex gap-4">
              <button
                onClick={handlePrev}
                className="p-3 rounded-full bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={handleNext}
                className="p-3 rounded-full bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setCurrentIndex(index);
                    setAutoPlay(false);
                  }}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentIndex
                      ? 'bg-primary w-8'
                      : 'bg-muted'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
