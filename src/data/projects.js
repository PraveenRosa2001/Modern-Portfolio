export const projects = [
  {
    slug: 'aviora-resort',
    title: 'Aviora Resort — Luxury Resort Booking Platform',
    tag: 'Client Project',
    period: '2026 – Present',
    status: 'LIVE',
    category: 'client',
    featured: false,
    image: '/projects/aviora-resort.png',
    initials: 'AR',
    accentColor: '#7C5CFF',
    description:
      'A booking platform for a luxury resort covering villas, dining, wellness and gallery sections. Built the complete reservation flow - dates, guest counts, villa and rate plan selection, add-ons, promotional codes, payment confirmation and saved bookings and structured the service layer for back-end integration before launching to production.',
    tech: ['ReactJs', 'C#', 'ASP.NET', 'MySQL', 'REST APIs', 'Tailwind CSS'],
    repo: 'https://github.com/PraveenRosa2001/Aviora_Resort',
    live: 'https://aviora-resort.vercel.app/'
  },
  {
    slug: 'lanka-spices',
    title: 'Lanka Spices — Spice E-Commerce Platform',
    tag: 'Client Project',
    period: '2026 – Present',
    status: 'LIVE',
    category: 'client',
    featured: false,
    image: '/projects/lanka-spices.png',
    initials: 'LS',
    accentColor: '#22D3EE',
    description:
      'An e-commerce storefront for a Sri Lankan spice retailer. Built the product catalogue and detail pages, weight-based variants with dynamic pricing and discounts, stock indicators, quantity selection, add-to-cart, image galleries, customer reviews and a delivery timeline, organised for back-end integration.',
    tech: ['ReactJs', 'C#', 'ASP.NET', 'MySQL', 'REST APIs'],
    repo: 'https://github.com/PraveenRosa2001/Lanka_Spices',
    live: 'https://lanka-spices.vercel.app/'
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
    title: 'CareSync — Hospital Management System',
    tag: 'Role-Based System',
    period: '06/2026 – 08/2026',
    // status: 'INTERNAL',
    category: 'industry',
    featured: false,
    image: '/projects/caresync.jpg',
    initials: 'MC',
    accentColor: '#FBBF24',
    description:
      'A role-based hospital management system for patients, doctors, administrators and pharmacy staff, secured with token-based access control. Implemented time-slot scheduling, appointment booking, patient registration, treatment records, prescriptions, pharmacy drug allocation, invoice generation and dashboard reporting on daily appointments.',
    tech: ['React.js', 'C#', 'ASP.NET', 'MySQL', 'JWT Auth', 'Material UI', 'Bootstrap', 'Chart.js', 'REST APIs'],
    repo: 'https://github.com/PraveenRosa2001/CareSync',
    live: ''
  },
  {
    slug: 'eco-bin',
    title: 'Eco-Bin — Smart Garbage Management System',
    tag: 'Mobile Application · Group Project',
    period: '2024',
    status: 'COMPLETED',
    category: 'industry',
    featured: false,
    image: '/projects/eco-bin.jpg',
    initials: 'EB',
    accentColor: '#4ADE80', 
    description:
      'Built the mobile application for a smart waste management system that reports bin status in real time. Developed the Flutter front end and part of the Firebase back end, delivering multi-provider authentication with email, Google, Facebook and phone OTP verification, separate resident and administrator views, live fill-level tracking across plastic, paper, organic and glass compartments, Google Maps bin locations with generated collection routes, and push notifications for full-bin alerts.',
    tech: ['Flutter', 'Firebase', 'Google Maps API', 'Arduino', 'Figma', 'REST APIs'],
    repo: 'https://github.com/PraveenRosa2001/EcoBin-Mobile-Application',
    live: ''
  },
  {
    slug: 'invoice-generation-system',
    title: 'Invoice Generation System — Multi-Payment Billing Platform',
    tag: 'Personal Project',
    period: '2025',
    status: 'COMPLETED',
    category: 'personal',
    featured: false,
    image: '/projects/invoice-generation-system.png',
    initials: 'IG',
    accentColor: '#FBBF24',
    description:
      'Developed an invoicing system supporting split payments, allowing a single bill to be settled across multiple part-payments while tracking the outstanding balance on each invoice. Captured payer name and contact number at the point of payment, applied discount and tax calculations to invoice totals, and delivered a searchable payment history that retrieves past invoices by customer name or phone number. Generated finished invoices as direct printouts or downloadable PDF documents.',
    tech: ['ReactJs', 'C#', 'ASP.NET', 'MySQL', 'REST APIs'],
    repo: '',
    live: ''
  }
];

export const projectCategories = [
  { id: 'all', label: 'ALL' },
  { id: 'client', label: 'CLIENT WORK' },
  { id: 'industry', label: 'INDUSTRY & GROUP' },
  { id: 'personal', label: 'PERSONAL' }
];
