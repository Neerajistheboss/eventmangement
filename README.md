# Luxury Event Organizer Landing Page

A modern, responsive ReactJS landing page for a luxury event organizer company specializing in high-end events like celebrity birthday parties, fan meet-and-greets, and exclusive song launch events.

## 🎯 Features

- **Modern Design**: Sleek, luxury-themed design with black, gold, and deep purple color palette
- **Responsive Layout**: Fully responsive design that works on all devices
- **Smooth Animations**: Framer Motion animations for enhanced user experience
- **Interactive Components**: 
  - Sticky navigation with smooth scrolling
  - Hero section with animated background elements
  - Services showcase with hover effects
  - Featured events gallery with modal view
  - Testimonials carousel
  - Contact form with validation
- **Luxury Styling**: Tailwind CSS with custom luxury color scheme and typography
- **Production Ready**: Clean, maintainable code structure

## 🚀 Technologies Used

- **React 18** - Modern React with hooks
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Lucide React** - Icon library
- **Google Fonts** - Playfair Display & Inter fonts

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd luxury-event-organizer
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to view the application.

## 🏗️ Project Structure

```
src/
├── components/
│   ├── Navbar.js          # Navigation component
│   ├── Hero.js            # Hero section
│   ├── Services.js        # Services showcase
│   ├── FeaturedEvents.js  # Events gallery
│   ├── Testimonials.js    # Client testimonials
│   ├── Contact.js         # Contact form
│   └── Footer.js          # Footer component
├── App.js                 # Main app component
├── index.js              # App entry point
└── index.css             # Global styles & Tailwind imports
```

## 🎨 Design System

### Colors
- **Primary Black**: `#0a0a0a`
- **Luxury Gold**: `#d4af37`
- **Deep Purple**: `#2d1b69`
- **Cream**: `#faf8f0`

### Typography
- **Headings**: Playfair Display (serif)
- **Body Text**: Inter (sans-serif)

### Animations
- Smooth scroll behavior
- Fade-in animations on scroll
- Hover effects and transitions
- Floating elements and rotating backgrounds

## 📱 Sections

### 1. Navigation
- Sticky navigation bar
- Smooth scrolling to sections
- Mobile-responsive menu
- Luxury branding

### 2. Hero Section
- Captivating headline: "Crafting Iconic Moments for Icons"
- Animated background elements
- Call-to-action buttons
- Statistics showcase

### 3. Services
- Three main service offerings:
  - Celebrity Birthday Parties
  - Fan Meet & Greets
  - Song Launch Events
- Feature lists and descriptions
- Hover animations

### 4. Featured Events
- Event gallery with images
- Modal view for detailed information
- Image carousel functionality
- Event categories and details

### 5. Testimonials
- Client testimonials carousel
- Star ratings
- Client information and photos
- Statistics section

### 6. Contact
- Comprehensive contact form
- Contact information display
- Form validation and submission
- Success message handling

### 7. Footer
- Company information
- Navigation links
- Social media links
- Copyright notice

## 🛠️ Customization

### Adding New Events
Edit the `featuredEvents` array in `FeaturedEvents.js`:
```javascript
const featuredEvents = [
  {
    id: 4,
    title: "Your Event Title",
    category: "Event Category",
    date: "Date",
    location: "Location",
    guests: "Guest Count",
    description: "Event description",
    images: ["image-url-1", "image-url-2"],
    highlights: ["Highlight 1", "Highlight 2"]
  }
];
```

### Modifying Colors
Update the color palette in `tailwind.config.js`:
```javascript
colors: {
  luxury: {
    black: '#your-black',
    gold: '#your-gold',
    purple: '#your-purple',
    // ... other colors
  }
}
```

### Adding New Services
Edit the `services` array in `Services.js`:
```javascript
const services = [
  {
    icon: YourIcon,
    title: "Service Title",
    description: "Service description",
    features: ["Feature 1", "Feature 2"],
    color: "from-color1 to-color2"
  }
];
```

## 📄 Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App

## 🌟 Key Features

- **Performance Optimized**: Lazy loading and optimized animations
- **Accessibility**: ARIA labels and semantic HTML
- **SEO Friendly**: Proper meta tags and structure
- **Cross Browser**: Compatible with all modern browsers
- **Mobile First**: Responsive design approach

## 📞 Contact Information

For questions or support regarding this landing page:

- **Email**: hello@luxuryevents.com
- **Phone**: +1 (555) 123-4567
- **Location**: Beverly Hills, CA

## 📄 License

This project is created for demonstration purposes. Feel free to use and modify as needed.

---

**Crafting Iconic Moments for Icons** ✨ 