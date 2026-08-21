export const projects = [
  {
    slug: 'aviora-resort',
    title: 'Aviora Resort — Luxury Resort Booking Platform',
    tag: 'Client Project',
    period: '2026 – Present',
    status: 'LIVE',
    category: 'client',
    featured: true,
    image: '/projects/aviora-resort.png',
    initials: 'AR',
    accentColor: '#7C5CFF',
    description:
      'A booking platform for a luxury resort covering villas, dining, wellness and gallery sections. Built the complete reservation flow — dates, guest counts, villa and rate plan selection, add-ons, promotional codes, payment confirmation and saved bookings — and structured the service layer for back-end integration before launching to production.',
    tech: ['ReactJs', 'C#', 'ASP.NET', 'MySQL', 'REST APIs', 'Tailwind CSS'],
    repo: 'https://github.com/PraveenRosa2001/Aviora_Resort',
    live: ''
  },
  {
    slug: 'lanka-spices',
    title: 'Lanka Spices — Spice E-Commerce Platform',
    tag: 'Client Project',
    period: '2026 – Present',
    status: 'LIVE',
    category: 'client',
    featured: true,
    image: '/projects/lanka-spices.png',
    initials: 'LS',
    accentColor: '#22D3EE',
    description:
      'An e-commerce storefront for a Sri Lankan spice retailer. Built the product catalogue and detail pages, weight-based variants with dynamic pricing and discounts, stock indicators, quantity selection, add-to-cart, image galleries, customer reviews and a delivery timeline, organised for back-end integration.',
    tech: ['ReactJs', 'C#', 'ASP.NET', 'MySQL', 'REST APIs'],
    repo: 'https://github.com/PraveenRosa2001/Lanka_Spices',
    live: ''
  },
  {
    slug: 'nocops',
    title: 'NOCOPS — Network Operations and Control Management System',
    tag: 'Dockyard Total Solutions · Internal System',
    period: '02/2025 – 08/2025',
    status: 'IN PRODUCTION',
    category: 'industry',
    featured: false,
    image: '/projects/nocops.png',
    initials: 'NC',
    accentColor: '#F472B6',
    description:
      'A real-time device monitoring module for a company-wide network operations platform. Built device registration, live online/offline status tracking, automated SMS and email downtime alerts, and a consolidated Help Desk, Device Status and Network Status dashboard. Enhanced the existing ticketing system and delivered ISP network monitoring.',
    tech: ['ReactJs', 'C#', 'ASP.NET', 'MySQL', 'REST APIs'],
    repo: '', // company-owned — renders as PRIVATE REPOSITORY
    live: ''
  },
  {
    slug: 'medicare',
    title: 'Medicare — Hospital Management System',
    tag: 'Role-Based System',
    period: '02/2025 – 08/2025',
    status: 'INTERNAL',
    category: 'industry',
    featured: false,
    image: '/projects/medicare.png',
    initials: 'MC',
    accentColor: '#FBBF24',
    description:
      'A role-based hospital management system for patients, doctors, administrators and pharmacy staff, secured with token-based access control. Implemented time-slot scheduling, appointment booking, patient registration, treatment records, prescriptions, pharmacy drug allocation, invoice generation and dashboard reporting on daily appointments.',
    tech: ['React.js', 'C#', 'ASP.NET', 'MySQL', 'JWT Auth', 'Material UI', 'Bootstrap', 'Chart.js', 'REST APIs'],
    repo: '',
    live: ''
  }
];

export const projectCategories = [
  { id: 'all', label: 'ALL' },
  { id: 'client', label: 'CLIENT WORK' },
  { id: 'industry', label: 'INDUSTRY' }
];
