'use client';

import Image from 'next/image';
import { Shield, Users, Clock, Headphones } from 'lucide-react';

export default function WhyChooseUs() {
  const features = [
    {
      icon: Shield,
      title: 'Best price guaranteed',
      description: "Find a lower price? We'll refund you 100% of the difference.",
    },
    {
      icon: Users,
      title: 'Experience driver',
      description: "Don't have driver? Don't worry, we have many experienced driver for you.",
    },
    {
      icon: Clock,
      title: '24 hour car delivery',
      description: 'Book your car anytime and we will deliver it directly to you.',
    },
    {
      icon: Headphones,
      title: '24/7 technical support',
      description: 'Have a question? Contact rentcars support any time when you have problem.',
    },
  ];

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-primary font-semibold text-sm uppercase tracking-wide mb-3">
            WHY CHOOSE US
          </p>
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
            We offer the best experience with our rental deals
          </h2>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Features */}
          <div className="space-y-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="flex gap-4"
                  style={{
                    animation: `fadeInUp 0.6s ease-out ${0.1 * index}s backwards`,
                  }}
                >
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-blue-100">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground mt-1">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Car Image */}
          <div
            className="relative h-96 lg:h-full flex items-center justify-center"
            style={{
              animation: 'slideInFromRight 0.8s ease-out',
            }}
          >
            <div className="relative w-full h-full max-w-md">
              <Image
                src="/images/audi-hero.png"
                alt="Premium Audi"
                fill
                className="object-contain drop-shadow-xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
