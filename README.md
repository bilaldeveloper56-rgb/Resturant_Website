# Nisar Charsi Tikka — Premium Pakistani Restaurant & BBQ Platform
### High-Fidelity Concept Demo & Reusable Platform

> **IMPORTANT DISCLAIMER**:  
> **Concept Demo — Not the Official Nisar Charsi Tikka Website.**  
> *This project is a modern digital platform prototype demonstration for **Nisar Charsi Tikka** (Namak Mandi, Peshawar). All prices are demo representations marked as "Price to be confirmed", and contact numbers or hours are to be confirmed with the restaurant. No official claims, awards, or fake testimonials are made.*

---

## 🌟 Key Features

1. **Brand Architecture & Reusability**:
   - Centralized restaurant configuration layer.
   - All branding, phone numbers, WhatsApp, address, opening hours, dishes, categories, and hero visuals can be rebranded instantly from the Admin settings for another restaurant client.

2. **Zero-Config Dual Database Engine**:
   - **Demo Mode (`DATABASE_MODE=demo`)**: Zero setup required! Runs in-memory with full CRUD operations for Menu, Categories, Enquiries, Gallery, and Settings.
   - **MongoDB Mode (`DATABASE_MODE=mongodb`)**: Seamless Mongoose-backed persistence.

3. **Digital Menu & Food Details**:
   - 14 authentic Pakistani BBQ, Karahi, and Tikka dishes.
   - Instant search, category tabs with layout transitions, availability status, portion sizes, and unverified price protection.
   - Food details page (`/menu/:id`) with quantity adjustment and instant enquiry cart adding.

4. **Order / Enquiry System**:
   - Cart drawer & dedicated Order page (`/order`).
   - Customer details, preferred follow-up channel (WhatsApp / Phone / Email), and real-time backend submission without fake payment claims.

5. **Visual Gallery & Lightbox**:
   - High-resolution food and charcoal kitchen showcase.
   - Lightbox modal with keyboard navigation (Arrow keys & Esc).

6. **Bulletproof SafeImage Component**:
   - Shimmer skeleton loading states.
   - Themed SVG fallback if images fail or are missing.

7. **Full Admin Suite (`/admin`)**:
   - **1-Click Demo Login** (`admin@nisarcharsi.demo` / `NisarDemo2026!`).
   - Overview metrics & statistics cards.
   - Menu CRUD with availability & featured toggles.
   - Category CRUD with display order.
   - Customer Enquiries pipeline with status updates (`New` → `Contacted` → `Preparing` → `Completed` → `Closed`).
   - Photo Gallery management.
   - Restaurant Platform Settings & "Restore Demo Defaults".

---

## 🛠️ Tech Stack

- **Frontend**: React 18/19, Vite, Tailwind CSS v4, Framer Motion, Lucide React, React Router v7
- **Backend**: Node.js, Express.js, JWT Authentication, CORS
- **Database**: Mongoose / In-Memory Demo Engine

---

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm run install:all
```

### 2. Start Dev Servers (Client & Server)
```bash
npm run dev
```
- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:5000`

### 3. Production Build
```bash
npm run build
```

---

## 🔐 Admin Portal Demo Credentials

- **URL**: `http://localhost:5173/admin/login`
- **Email**: `admin@nisarcharsi.demo`
- **Password**: `NisarDemo2026!`
- *(Includes a 1-click Demo Login button on the login screen)*
