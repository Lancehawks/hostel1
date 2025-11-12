# KotaStay - Premium Student Hostel Website

A professional, modern, and fully responsive multi-page website template for student hostels in Kota, Rajasthan.

## Features

- **Modern Design**: Clean, professional design with smooth animations and transitions
- **Fully Responsive**: Optimized for all devices (mobile, tablet, desktop)
- **Multi-Page Structure**: Separate pages for better organization and SEO
- **WhatsApp Integration**: Direct WhatsApp contact buttons for easy communication
- **No Backend Required**: Static website with client-side functionality
- **Image Gallery**: Interactive lightbox gallery with Unsplash images
- **Professional Components**: Hero sections, testimonials, features, pricing cards

## Pages

1. **Home** (`/`) - Hero, Why Choose Us, Features Preview, Rooms Preview, CTA
2. **About** (`/about`) - Story, Mission, Vision, Values, Statistics, Testimonials
3. **Amenities** (`/amenities`) - Complete list of all facilities and services
4. **Rooms** (`/rooms`) - Detailed room types with pricing and features
5. **Gallery** (`/gallery`) - Photo gallery with lightbox functionality
6. **Contact** (`/contact`) - WhatsApp, Phone, Email contact cards with location info

## Technologies Used

- Next.js 15 (App Router)
- React 19
- Tailwind CSS
- JavaScript (ES6+)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
```bash
cd hostel1
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Building for Production

```bash
npm run build
npm start
```

## Customization

### Contact Information

Update the following files with your contact details:

- `/components/Navigation.js` - WhatsApp button in header
- `/components/Footer.js` - Footer contact information
- `/components/ContactInfo.js` - Contact page information

Current contact details:
- Phone: +91 8485897427
- Email: business@lancehawks.com
- WhatsApp: +91 8485897427

### Images

Replace Unsplash URLs in the following files with your own hostel images:

- `/components/Hero.js`
- `/components/Rooms.js`
- `/components/RoomsPreview.js`
- `/components/Gallery.js`
- `/components/AboutContent.js`

### Branding

- **Logo/Name**: Update "KotaStay" in Navigation and Footer components
- **Colors**: Modify Tailwind colors in components (default: indigo-600, purple-600)
- **Content**: Update text content in all page components

## Folder Structure

```
hostel1/
├── app/
│   ├── about/
│   │   └── page.js
│   ├── amenities/
│   │   └── page.js
│   ├── contact/
│   │   └── page.js
│   ├── gallery/
│   │   └── page.js
│   ├── rooms/
│   │   └── page.js
│   ├── globals.css
│   ├── layout.js
│   └── page.js
├── components/
│   ├── AboutContent.js
│   ├── AboutHero.js
│   ├── ContactInfo.js
│   ├── CTASection.js
│   ├── Features.js
│   ├── FeaturesPreview.js
│   ├── Footer.js
│   ├── Gallery.js
│   ├── Hero.js
│   ├── Navigation.js
│   ├── Rooms.js
│   ├── RoomsPreview.js
│   ├── Testimonials.js
│   └── WhyChooseUs.js
└── README.md
```

## Features Breakdown

### Navigation
- Fixed top navigation bar
- Responsive mobile menu
- WhatsApp contact button
- Smooth page transitions

### Hero Section
- Full-screen hero with gradient overlay
- Call-to-action buttons
- Statistics showcase
- Animated scroll indicator

### Features/Amenities
- 12 feature cards with icons
- Hover effects
- Grid layout (responsive)
- Detailed descriptions

### Rooms
- 3 room types (Single, Double, Triple)
- Pricing information
- Feature lists
- "Most Popular" badge
- Direct booking links

### Gallery
- Masonry grid layout
- Lightbox modal
- Hover effects
- Category labels

### Testimonials
- 6 student testimonials
- Star ratings
- Profile images
- CTA section

### Contact
- WhatsApp integration
- Phone link
- Email link
- Office hours
- Location information
- Visit scheduling

### Footer
- Quick links
- Services list
- Contact information
- Social media links
- WhatsApp float button
- Lancehawks branding

## SEO Optimizations

- Descriptive page titles and meta descriptions
- Semantic HTML structure
- Alt tags for all images
- Proper heading hierarchy
- Mobile-responsive design
- Fast loading times

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## License

This template is created by [Lancehawks](https://lancehawks.com) for hostel businesses.

## Support

For support or customization requests:
- Email: business@lancehawks.com
- Phone: +91 8485897427
- Website: [https://lancehawks.com](https://lancehawks.com)

---

**Built with ❤️ by Lancehawks**
