# RentCars Landing Page

A modern, responsive car rental landing page built with React, Vite, and vanilla CSS.

## Project Structure

```
src/
├── components/
│   └── loading_page/
│       ├── header/
│       │   ├── Header.jsx
│       │   └── Header.css
│       ├── hero/
│       │   ├── Hero.jsx
│       │   └── Hero.css
│       ├── popular_rental_deals/
│       │   ├── PopularCars.jsx
│       │   ├── CarCard.jsx
│       │   ├── PopularCars.css
│       │   └── CarCard.css
│       ├── how_it_works/
│       │   ├── HowItWorks.jsx
│       │   └── HowItWorks.css
│       ├── why_choose_us/
│       │   ├── WhyChooseUs.jsx
│       │   └── WhyChooseUs.css
│       ├── testimonial/
│       │   ├── Testimonials.jsx
│       │   └── Testimonials.css
│       ├── download_rentcars/
│       │   ├── DownloadApp.jsx
│       │   └── DownloadApp.css
│       └── footer/
│           ├── Footer.jsx
│           └── Footer.css
├── styles/
│   └── global.css
├── App.jsx
└── main.jsx
```

## Features

- **Sticky Header** - Navigation that stays on top while scrolling
- **Hero Section** - With RTL car animation (slides in from right with `carMove` keyframes)
- **Popular Cars Section** - Fetches real car data from API (https://myfakeapi.com/api/cars/)
- **How It Works** - 3-step rental process with brand logos
- **Why Choose Us** - 4 key features with icons and descriptions
- **Testimonials** - Auto-scrolling carousel with manual navigation
- **Download App** - Email collection form with app store buttons
- **Dark Footer** - Complete footer with links and social media

## Tech Stack

- **React 18.2.0** - UI framework
- **Vite 5.0.8** - Build tool and dev server
- **Axios 1.7.7** - API requests
- **CSS3** - Styling with custom animations and responsive design

## Installation

1. Install dependencies:
```bash
npm install
```

2. Run development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

## Animations

The project includes custom CSS animations:
- `carMove` - Car slides in from right (used in Hero section)
- `slideInFromLeft` - Elements slide in from left
- `fadeInUp` - Elements fade in and move up
- `fadeIn` - Simple fade animation

## API Integration

The popular cars section fetches data from:
```
https://myfakeapi.com/api/cars/
```

It displays the top 4 most popular cars with search functionality. If the API fails, fallback data is displayed.

## Responsive Design

All sections are fully responsive with breakpoints at:
- Desktop: 1200px
- Tablet: 768px
- Mobile: 320px

## Color Scheme

- Primary Blue: `#0052CC`
- Dark Text: `#1A1A1A`
- Light Gray: `#F5F5F5`
- White: `#FFFFFF`
- Text Gray: `#666666`
- Light Blue: `#E8F0FF`

## License

Private - All Rights Reserved
