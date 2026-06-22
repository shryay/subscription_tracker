# 🚀 SubTrack: Intelligent Subscription & Renewal Dashboard

![Subscription Tracker](https://i.ibb.co/0RRTy9Fx/Screenshot-1453.png)

![Subscription Tracker](https://i.ibb.co/ZzN1jHwx/Screenshot-1454.png)

![Subscription Tracker](https://i.ibb.co/TqN5GMj4/Screenshot-1455.png)

A full-stack web application designed to aggregate a user's recurring SaaS applications, cloud infrastructure, and streaming subscriptions. **SubTrack** provides deep visibility into monthly cash-flow burn, automated renewal tracking, and predictive analytics. 

Built as part of the **Quantiphi Vibe Coding Assessment**.

---

## 🌟 Core Features (Assessment Requirements)

- **Cost Uniformity Engine:** Automatically normalizes diverse billing cycles (Monthly vs. Yearly) into a unified **Total Monthly Burn Rate**.
- **Date Intersect Calculator:** Identifies upcoming renewals occurring within the next 7 days and dynamically flags them with color-coded severity badges (e.g., *Critical*, *Warning*).
- **Interactive "Vibe Check" UI:** Instantly toggle subscriptions between 'Active' and 'Paused'. Paused subscriptions are dynamically removed from active burn rate calculations in real-time.
- **Zero-Setup Database:** Runs seamlessly using an embedded **H2 Database** for immediate, out-of-the-box data persistence.

---

## 🔥 Bonus Features (Going Above & Beyond)

To demonstrate enterprise readiness and scalability, several advanced features were implemented beyond the core requirements:

### 1. 📈 Predictive Analytics (AI-Style Insights)
- Implemented a **12-Month Projection Engine** that calculates cumulative future spending based on the user's active subscriptions.
- Visualized using a stunning, animated **Recharts AreaChart** with dynamic gradients.
- Includes automated, logic-driven text insights (e.g., *"CLOUD subscriptions contribute most to spending"*).

### 2. 🌍 Global Multi-Currency Engine
- Users can instantly toggle between **INR (₹), USD ($), EUR (€), and GBP (£)**.
- The entire dashboard—including graphs, metric cards, and the data grid—recalculates exchange rates instantaneously on the frontend without requiring backend reloading.

### 3. 💾 Advanced Export System
- Implemented one-click financial reporting.
- Users can export their entire subscription database into **CSV**, **Excel (.xlsx)**, or beautifully formatted **PDF** documents for local record-keeping.

### 4. ⚡ High-Performance Architecture (Spring Caching)
- Integrated **Spring Boot `@Cacheable`** to cache heavy dashboard metric calculations in server memory.
- Dramatically reduces database load.
- Uses smart `@CacheEvict` logic to instantly invalidate and refresh the cache whenever a user adds or toggles a subscription.

### 5. ⏰ Automated Cron Jobs (Background Tasks)
- Configured a **Spring `@Scheduled`** background task that executes every day at midnight.
- The system automatically scans the database for active subscriptions renewing in exactly 3 days and generates **Mock Email Reminder Alerts** directly in the backend server console.

### 6. 🎨 Premium Glassmorphism Design
- Replaced standard CSS with a breathtaking **Tailwind CSS v4** design system.
- Features backdrop blurs, animated hover states, dynamic dark mode gradients, and a sleek, modern, highly-responsive layout.

---

## 🚀 Tech Stack

### **Backend:**
- **Java 17** & **Spring Boot 3**
- **Spring Data JPA** (Hibernate)
- **H2 In-Memory Database**
- **Spring Boot Cache** (Performance Optimization)

### **Frontend:**
- **React 18** (Functional Components & Hooks)
- **Vite** (Next-generation frontend tooling)
- **Tailwind CSS v4** (Utility-first styling & animations)
- **Recharts** (Data Visualization)
- **jsPDF & SheetJS** (Document Exporting)

---

## 🛠️ How to Run Locally

### 1. Backend (Spring Boot)
1. Open a terminal and navigate to the `subscription-tracker-backend` folder.
2. Run the application using the Maven wrapper:
   ```bash
   mvn spring-boot:run
   ```
3. The server will start on `http://localhost:8080`.
4. The H2 Database console is accessible at `http://localhost:8080/h2-console` (JDBC URL: `jdbc:h2:mem:subscriptiondb`, Username: `sa`, Password: `[blank]`).

### 2. Frontend (Vite + React)
1. Open a new terminal and navigate to the `subscription-tracker-frontend` folder.
2. Install the necessary dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Access the gorgeous dashboard at `http://localhost:5173`.
