'use client';

import { MapPin, Calendar, Car } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      icon: MapPin,
      title: 'Choose location',
      description: 'Choose your end find your best car',
    },
    {
      icon: Calendar,
      title: 'Pick-up date',
      description: 'Select your pick up date and time book your car',
    },
    {
      icon: Car,
      title: 'Book your car',
      description: 'Book your car and we will deliver it directly to you',
    },
  ];

  const brands = [
    { name: 'Honda', logo: 'HONDA' },
    { name: 'Jaguar', logo: 'JAGUAR' },
    { name: 'Nissan', logo: 'NISSAN' },
    { name: 'Volvo', logo: 'VOLVO' },
    { name: 'Audi', logo: 'AUDI' },
    { name: 'AC', logo: 'AC' },
  ];

  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-primary font-semibold text-sm uppercase tracking-wide mb-3">
            HOW IT WORK
          </p>
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground">
            Rent with following 3 working steps
          </h2>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={index}
                className="text-center"
                style={{
                  animation: `fadeInUp 0.6s ease-out ${0.1 * index}s backwards`,
                }}
              >
                <div className="flex justify-center mb-6">
                  <div className="h-16 w-16 rounded-full bg-blue-100 flex items-center justify-center">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {step.title}
                </h3>
                <p className="text-muted-foreground">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Brand Logos */}
        <div className="border-t pt-12">
          <p className="text-center text-muted-foreground mb-8 uppercase text-sm font-semibold">
            Our Partner Brands
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {brands.map((brand, index) => (
              <div
                key={index}
                className="flex items-center justify-center p-4 bg-white rounded-lg border border-border hover:shadow-md transition-shadow"
                style={{
                  animation: `fadeInUp 0.6s ease-out ${0.05 * index}s backwards`,
                }}
              >
                <span className="font-bold text-sm text-gray-600 text-center">
                  {brand.logo}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
