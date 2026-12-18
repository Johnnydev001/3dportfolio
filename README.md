# 🌟 3D Interactive Portfolio (not-active older version)

A modern, immersive 3D portfolio website featuring an interactive office environment where visitors can explore professional information in an engaging and unique way. Built with cutting-edge web technologies to deliver an exceptional user experience.

![Portfolio Preview](public/imgs/repo-preview.png)

## 🎯 Overview

This portfolio offers two distinct viewing modes:

- **3D World Mode**: An interactive 3D office environment where users can explore personal details, interact with a virtual laptop, and navigate through different sections
- **Webpage Mode**: A traditional, responsive single-page application with smooth scrolling sections

## ✨ Key Features

### 🎮 Interactive 3D World

- Fully navigable 3D office scene built with Three.js
- Interactive elements (laptop, social media links, downloadable CV)
- Day/night mode toggle with dynamic lighting
- Smooth camera animations and transitions
- Performance detection with fallback options

### 🌐 Multi-language Support

- English and Portuguese translations
- Seamless language switching
- Localized content for all sections

### 📱 Progressive Web App (PWA)

- Installable on desktop and mobile devices
- Offline support
- Optimized for performance
- Full-screen experience

### 🎨 Modern UI/UX

- Responsive design for all screen sizes
- Dark/light theme support
- Smooth animations powered by GSAP
- Accessible navigation with ARIA labels
- Performance-optimized rendering

### 📊 Content Sections

- **Hero**: Dynamic typing effect with multiple role descriptions
- **About**: Personal introduction and background
- **Experience**: Professional work history
- **Projects**: Showcase of completed projects with descriptions
- **Expertise**: Skills, certifications, languages, and education
- **Contact**: Direct links to social media and email

## 🚀 Tech Stack

### Frontend Framework

- **Astro** - Static site generator with partial hydration
- **React** - UI component library
- **TypeScript** - Type-safe JavaScript

### 3D Graphics

- **Three.js** - 3D rendering engine
- **@react-three/fiber** - React renderer for Three.js
- **@react-three/drei** - Useful helpers for react-three-fiber
- **@react-spring/three** - Physics-based animations

### Styling & Animation

- **Tailwind CSS** - Utility-first CSS framework
- **GSAP** - Professional-grade animation library
- **@gsap/react** - React bindings for GSAP

### Internationalization

- **astro-i18next** - i18n integration for Astro
- **react-i18next** - i18n framework for React

### Additional Libraries

- **react-scroll** - Smooth scrolling navigation
- **react-typed** - Typing animation effect
- **react-ga4** - Google Analytics 4 integration
- **maath** - Math utilities for 3D graphics

## 📁 Project Structure

```text
3dportfolio/
├── public/                      # Static assets
│   ├── files/                   # Downloadable files (CV, etc.)
│   ├── fonts/                   # Custom fonts
│   ├── icons/                   # Icon assets
│   ├── imgs/                    # Images
│   ├── locales/                 # Translation files
│   │   ├── en/                  # English translations
│   │   └── pt/                  # Portuguese translations
│   ├── models/                  # 3D model files
│   └── pwa/                     # PWA assets
│       └── manifest.webmanifest
├── src/
│   ├── components/              # React components
│   │   ├── icons/               # SVG icon components
│   │   ├── models/              # 3D model components
│   │   │   └── office/          # Office scene components
│   │   ├── experienceComponent/ # Experience section components
│   │   └── utils/               # Utility components
│   ├── layouts/                 # Astro layouts
│   ├── pages/                   # Route pages
│   │   ├── index.astro          # English home page
│   │   ├── 404.astro            # English 404 page
│   │   └── pt/                  # Portuguese pages
│   ├── state/                   # State management
│   │   └── reducer.js           # Redux-style reducer
│   ├── types/                   # TypeScript type definitions
│   └── constants.js             # App constants
├── astro.config.mjs             # Astro configuration
├── astro-i18next.config.mjs     # i18n configuration
├── tailwind.config.mjs          # Tailwind configuration
├── tsconfig.json                # TypeScript configuration
└── package.json                 # Dependencies and scripts
```

## 🎭 3D World Features

The interactive 3D world includes:

- **Office Environment**: A detailed 3D office scene
- **Laptop Interaction**: Click to open/close and view portfolio content
- **Personal Details Bubbles**: Clickable information points
- **Social Media Links**: Interactive 3D elements linking to profiles
- **Day/Night Toggle**: Dynamic lighting changes
- **Camera Controls**: Zoom and navigate through the scene

## 🔧 Performance Optimization

The portfolio implements several performance optimizations:

- **Partial Hydration**: Only interactive components are hydrated
- **Lazy Loading**: Components and assets loaded on demand
- **Performance Detection**: Automatic detection of low-performance devices
- **Responsive Assets**: Optimized images and models for different screen sizes
- **Code Splitting**: Automatic code splitting via Astro

## 🤝 Contributing

Contributions, issues, and feature requests are not required, as this repository's purpose is just to showcase how the portfolio website was built.

## 📝 License

This project is the personal portfolio of João Saraiva. All rights reserved.

## 👤 Contact

**João Saraiva**

- LinkedIn: [João Saraiva](https://www.linkedin.com/in/joão-saraiva-ab662b197/)
- GitHub: [@Johnnydev001](https://github.com/Johnnydev001)
- Twitter: [@JohnnySaraiva00](https://twitter.com/JohnnySaraiva00)
- Email: j.pedroabrantessaraiva@gmail.com

Made with ❤️ by João Saraiva © 2025
