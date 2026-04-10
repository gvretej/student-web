# CBIT Smart Campus Platform 🎓

A comprehensive, enterprise-grade university management system for **C.Byregowda Institute of Technology**. This platform features a decoupled architecture with a standalone Node.js API and a Next.js frontend.

## 🚀 Folder Structure

-   **/frontend (cbit-campus):** Next.js application (Frontend & Student/Admin UI).
-   **/backend:** Node.js & Express server (API & Database).

## 🛠️ Getting Started

### 1. Prerequisites
- Node.js (v18+)
- npm

### 2. Setup & Installation

**Backend Setup:**
```bash
cd backend
npm install
npx prisma db push
npx prisma generate
node server.js
```

**Frontend Setup:**
```bash
cd cbit-campus
npm install
npm run dev
```

### 3. Accessing the Platform
- **Frontend:** [http://localhost:3000](http://localhost:3000)
- **Backend API:** [http://localhost:5000](http://localhost:5000)
- **Database GUI (Prisma Studio):** [http://localhost:5555](http://localhost:5555) (Run `npx prisma studio` in backend)

## 🔑 Demo Credentials
- **Admin:** `admin@cbit.edu` | `admin123`
- **Student:** `student@cbit.edu` | `student123`

## ✨ Features
- ✅ **Admissions Portal:** Multi-step registration.
- ✅ **Student Dashboard:** Attendance tracker, grades, and schedules.
- ✅ **Admin Panel:** Real-time stats and content management.
- ✅ **AI Chatbot:** Intelligent campus assistant.
- ✅ **PWA Support:** Installable as a mobile app.
- ✅ **Multi-language:** English and Kannada support.
- ✅ **Modules:** Faculty Directory, Placements, Gallery, Timetables, Fee Payment (Demo), and more.

## 📍 Location
Toradevandahalli, Kolar District, Karnataka, India.
All departments (CSE, AIML, IT, ECE, Mechanical, Civil) supported.
