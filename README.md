
# Srajan Gupta - Portfolio Website

## Project Overview

This is a modern, responsive portfolio website showcasing my skills, projects, and experience as a Full-Stack Developer and AI Enthusiast.

## Features

- Responsive design with modern UI/UX
- Smooth scrolling navigation
- Interactive contact form with EmailJS integration
- Project showcase with GitHub integration
- Skills and experience sections
- Dark theme with purple/pink gradient accents

## Technologies Used

- **Frontend**: React, TypeScript, Vite
- **Styling**: Tailwind CSS, shadcn/ui components
- **Contact Form**: EmailJS
- **Icons**: Lucide React
- **Deployment**: Static hosting

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd portfolio-website
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:8080`

## Project Structure

```
src/
├── components/        # Reusable UI components
├── pages/            # Main page components
├── hooks/            # Custom React hooks
├── lib/              # Utility functions
└── main.tsx          # Application entry point
```

## Projects

- **CGC Study Hub** — Collaborative learning platform for CGC Landran students with notes, discussion forums, study groups, and event scheduling. (Repo: https://github.com/srajan2026/cgc-study-hub)
- **Doctors Appointment** — Appointment booking and management app for clinics with calendar integration, patient records, and email notifications. (Repo: https://github.com/srajan2026/doctors-appointment)

## Contact Form Configuration

The contact form uses EmailJS for sending emails. To configure:

1. Create an account at [EmailJS](https://www.emailjs.com/)
2. Set up your email service
3. Create an email template
4. Update the service ID, template ID, and public key in the contact form

## Building for Production

```bash
npm run build
```

This will create a `dist` folder with the production build.

## Deployment

The project can be deployed to any static hosting service such as:
- Vercel
- Netlify
- GitHub Pages
- Firebase Hosting

## License

© 2024 Srajan Gupta. All rights reserved.
