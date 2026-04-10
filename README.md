# CBIT Smart Campus Platform 🎓 [Production Ready]

A high-performance, unified, and mobile-ready university management system for **C.Byregowda Institute of Technology**. 

This platform uses a unified **Next.js Monolith** architecture, integrating both the Frontend and the Backend API into a single deployable package for Vercel.

## 🚀 Key Features
- ✅ **Admissions Portal:** Multi-step registration.
- ✅ **Student Dashboard:** Attendance tracker, grades, and schedules.
- ✅ **Admin Panel:** Real-time stats and content management.
- ✅ **AI Chatbot:** Intelligent campus assistant.
- ✅ **PWA Support:** Installable as a mobile app.
- ✅ **Multi-language:** English and Kannada support.
- ✅ **Infrastructure:** Next.js (App Router), Prisma ORM, PostgreSQL/SQLite.

## 🛠️ Local Development

1.  **Install dependencies:**
    ```bash
    npm install
    ```
2.  **Initialize Database:**
    ```bash
    npx prisma db push
    npx prisma generate
    ```
3.  **Seed Data:**
    ```bash
    npm run dev
    # In another terminal:
    node -e "fetch('http://localhost:3000/api/seed',{method:'POST'})"
    ```

## 🌐 Production Deployment (Vercel)

1.  **Database:** Migrate to a cloud database (e.g., [Supabase](https://supabase.com)).
2.  **Environment Variables:** Set your `DATABASE_URL` in the Vercel dashboard.
3.  **Build:** Vercel will automatically detect the Next.js project and deploy.

## 🔑 Demo Credentials
- **Admin:** `admin@cbit.edu` | `admin123`
- **Student:** `student@cbit.edu` | `student123`

## 📍 Location
Toradevandahalli, Kolar District, Karnataka, India.
All departments (CSE, AIML, IT, ECE, Mechanical, Civil) supported.
