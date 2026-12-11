# Jemish Mangukiya - Portfolio Website

A premium, modern, responsive portfolio website for a Data Analyst, SQL Developer, and Python Developer.

## Features

- **Modern Design**: Dark-first theme with elegant gradients and glassmorphism effects
- **Animated Elements**: Smooth page transitions, scroll-triggered animations, and interactive hover states
- **Responsive Layout**: Fully mobile, tablet, and desktop responsive design
- **Dark/Light Mode**: Theme toggle functionality
- **Interactive Components**: Smooth scrolling navigation, animated statistics, and visualizations
- **SEO Optimized**: Meta tags and semantic HTML structure

## Tech Stack

- React 18
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd portfolio/portfolio-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
portfolio-frontend/
├── src/
│   ├── components/
│   │   └── sections/
│   │       ├── Navigation.tsx
│   │       ├── Hero.tsx
│   │       ├── About.tsx
│   │       ├── Experience.tsx
│   │       ├── Projects.tsx
│   │       ├── Skills.tsx
│   │       ├── Education.tsx
│   │       └── Contact.tsx
│   ├── App.tsx
│   ├── main.tsx
│   ├── tailwind.css
│   └── index.css
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.js
```

## Configuration

### Theme Colors

The project uses a dark-first color palette:
- Background: `#0F1115`
- Card: `#1A1D24`
- Primary (Blue): `#3B82F6`
- Secondary (Purple): `#8B5CF6`
- Tertiary (Cyan): `#06B6D4`

### Links

Update the following links in the respective components to match your actual profiles:

- GitHub: `https://github.com/jemish-mangukiya`
- LinkedIn: `https://www.linkedin.com/in/jemish005/`
- Email: `jemishgm103@gmail.com`
- Resume PDF: Update the download link in Navigation.tsx

## Customization

### Adding New Projects

Edit the `projects` array in `src/components/sections/Projects.tsx`.

### Modifying Content

Update the text content directly in each component file:
- About.tsx
- Experience.tsx
- Skills.tsx
- Education.tsx
- Contact.tsx

### Customizing Animations

Animations are configured in:
- Tailwind config (transitions, keyframes)
- Framer Motion variants in each component

### Theme Customization

Modify the color palette in `tailwind.config.js`:

```javascript
colors: {
  background: { DEFAULT: '#0F1115', card: '#1A1D24' },
  primary: '#3B82F6',
  // ... other colors
}
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the MIT License.

## Credits

Built with React, TypeScript, Tailwind CSS, Framer Motion, and Lucide React icons.