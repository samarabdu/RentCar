'use client';

import { useState } from 'react';
import { Heart, Users, Zap, Maximize2 } from 'lucide-react';

export default function CarCard({ car, index }) {
  const [isFavorite, setIsFavorite] = useState(false);

  // Fallback data for display
  const displayName = car.model || 'Premium Car';
  const displayPrice = car.price ? `$${car.price}` : '$1,500';
  const displayRating = car.rating || 4.8;
  const reviewCount = car.reviews || 2436;

  return (
    <div
      className="bg-white rounded-lg border border-border overflow-hidden hover:shadow-lg transition-shadow"
      style={{
        animation: `fadeInUp 0.6s ease-out ${0.1 * index}s backwards`,
      }}
    >
      {/* Image Container */}
      <div className="relative h-48 bg-gradient-to-br from-blue-50 to-gray-50 flex items-center justify-center overflow-hidden group">
        {/* Placeholder for car image */}
        <div className="text-center">
          <div className="text-4xl mb-2">🚗</div>
          <p className="text-xs text-muted-foreground">{displayName}</p>
        </div>

        {/* Favorite Button */}
        <button
          onClick={() => setIsFavorite(!isFavorite)}
          className="absolute top-3 right-3 p-2 rounded-full bg-white shadow hover:shadow-md transition-shadow"
        >
          <Heart
            className={`w-5 h-5 ${
              isFavorite
                ? 'fill-red-500 text-red-500'
                : 'text-muted-foreground'
            }`}
          />
        </button>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Title and Rating */}
        <h3 className="font-semibold text-foreground mb-1">{displayName}</h3>
        <div className="flex items-center gap-2 mb-4">
          <div className="flex gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <span
                key={i}
                className={`text-sm ${
                  i < Math.floor(displayRating) ? 'text-yellow-400' : 'text-gray-300'
                }`}
              >
                ★
              </span>
            ))}
          </div>
          <span className="text-xs text-muted-foreground">
            {displayRating} ({reviewCount.toLocaleString()} reviews)
          </span>
        </div>

        {/* Features */}
        <div className="grid grid-cols-2 gap-2 mb-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            <span>4 Passengers</span>
          </div>
          <div className="flex items-center gap-1">
            <Zap className="w-4 h-4" />
            <span>Auto</span>
          </div>
          <div className="flex items-center gap-1">
            <Maximize2 className="w-4 h-4" />
            <span>Air Conditioning</span>
          </div>
          <div className="flex items-center gap-1">
            <span>🚪</span>
            <span>2 Doors</span>
          </div>
        </div>

        {/* Price and Button */}
        <div className="flex items-center justify-between pt-4 border-t border-border">
          <div>
            <p className="text-sm text-muted-foreground">Price</p>
            <p className="font-bold text-lg text-foreground">{displayPrice}</p>
            <p className="text-xs text-muted-foreground">/day</p>
          </div>
          <button className="px-6 py-2 bg-primary text-primary-foreground rounded-lg font-medium text-sm hover:opacity-90 transition-opacity">
            Rent Now →
          </button>
        </div>
      </div>
    </div>
  );
}
