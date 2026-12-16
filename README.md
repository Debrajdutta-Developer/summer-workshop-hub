# AI & Robotics Summer Workshop Hub

A modern, high-performance web application designed to manage enrolments for an **AI & Robotics Summer Workshop for Kids (9–14)**. 

Built with a modern TypeScript stack, it includes a workshop landing page, a validated enquiry form, and an admin enquiry dashboard backed by Supabase.

## 🚀 What It Is (Project Overview)

This project serves as a comprehensive portal for a 4-week online workshop. It provides:
- **Interactive Landing Page**: Engaging sections (Hero, Details, Outcomes, FAQ) designed to convert visitors into participants.
- **Enrolment System**: A validated registration form that securely captures student information.
- **Admin Dashboard**: A protected interface for administrators to view, track, and manage student enquiries.
- **API Layer**: Secure server-side functions for handling data persistence and validation.

## 🛠️ How It Works (Technical Architecture)

The application leverages a cutting-edge **Full-stack React** architecture:

### Frontend
- **React 19**: Utilizing the latest features for optimal performance and developer experience.
- **TanStack Start**: A full-stack React framework that provides Server-Side Rendering (SSR), ensuring fast initial loads and excellent SEO.
- **TanStack Router**: Type-safe routing for seamless navigation between the landing page, auth, and admin views.
- **Tailwind CSS 4**: A modern CSS framework for building beautiful, responsive, and maintainable interfaces.
- **Radix UI & Lucide**: Accessible UI primitives and high-quality iconography for a professional look and feel.

### Backend & Data
- **TanStack Start (Server Functions)**: Handles API requests (e.g., `/api/enquiry`) with server-side validation.
- **Supabase**: 
  - **Database**: PostgreSQL for storing enquiries and user roles.
  - **Auth**: Secure authentication for the admin dashboard.
  - **RLS (Row Level Security)**: Protects sensitive data at the database level.
- **Zod**: Ensures end-to-end type safety by validating data both on the client and the server.

### State Management
- **TanStack Query (React Query)**: Manages server-side state, caching, and synchronization for the admin dashboard.

## 💡 Why It Works (Design Decisions)

1. **SEO Optimized**: By using **TanStack Start (SSR)**, every page (especially the landing page) is fully crawlable by search engines, which is critical for marketing the workshop.
2. **Robust Type Safety**: The combination of **TypeScript** and **Zod** ensures that data is consistent from the form input all the way to the database, preventing common bugs and ensuring data integrity.
3. **Responsive & Accessible**: Built with **Tailwind CSS** and **Radix UI**, the site is fully responsive (mobile-first) and follows accessibility best practices, making it usable for all parents and students.
4. **Scalable Backend**: **Supabase** provides a scalable backend that can handle thousands of enquiries without needing complex server management.
5. **Polished UX**: Features like **Sonner** for toast notifications and **Framer Motion** for smooth transitions provide a high-end feel that builds trust with potential enrollees.

---

## 🛠️ Getting Started

### Prerequisites
- Node.js (Latest LTS)
- A Supabase account

### Installation
1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env` and fill in your Supabase credentials:
   ```bash
   cp .env.example .env
   ```

### Development
Start the development server:
```bash
npm run dev
```

### Build & Deploy
Refer to [DEPLOY.md](./DEPLOY.md) for detailed instructions on setting up Supabase and deploying to Vercel.
