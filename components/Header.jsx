'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
            <span className="text-white font-bold text-sm">RC</span>
          </div>
          <span className="font-bold text-lg text-foreground">RENTCARS</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="#" className="text-sm text-foreground hover:text-primary transition-colors">
            Become a renter
          </Link>
          <Link href="#" className="text-sm text-foreground hover:text-primary transition-colors">
            Rental deals
          </Link>
          <Link href="#" className="text-sm text-foreground hover:text-primary transition-colors">
            How it work
          </Link>
          <Link href="#" className="text-sm text-foreground hover:text-primary transition-colors">
            Why choose us
          </Link>
        </div>

        {/* Auth Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <button className="px-4 py-2 text-sm text-foreground hover:text-primary transition-colors">
            Sign in
          </button>
          <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:opacity-90 transition-opacity">
            Sign up
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 rounded-lg hover:bg-muted"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-border">
          <div className="px-4 py-3 space-y-2">
            <Link href="#" className="block text-sm text-foreground hover:text-primary py-2">
              Become a renter
            </Link>
            <Link href="#" className="block text-sm text-foreground hover:text-primary py-2">
              Rental deals
            </Link>
            <Link href="#" className="block text-sm text-foreground hover:text-primary py-2">
              How it work
            </Link>
            <Link href="#" className="block text-sm text-foreground hover:text-primary py-2">
              Why choose us
            </Link>
            <div className="pt-2 space-y-2 border-t border-border mt-2">
              <button className="w-full px-4 py-2 text-sm text-foreground hover:text-primary">
                Sign in
              </button>
              <button className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium">
                Sign up
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
