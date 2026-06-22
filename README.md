# Subscription Tracker & Renewal Dashboard

A full-stack web application designed to aggregate a user's recurring SaaS applications and streaming subscriptions, track renewal dates, and monitor monthly cash-flow burn. Built as part of the Quantiphi Vibe Coding Assessment.

## 📸 Screenshots

*(Please save your screenshots as `dashboard.png` in the root folder to display them here!)*
![Dashboard Demo](./dashboard.png)

## 🚀 Tech Stack

**Backend:**
- Java 17
- Spring Boot 3
- Spring Data JPA
- H2 In-Memory Database (No external DB setup required)

**Frontend:**
- React 18
- Vite
- Tailwind CSS v4
- Recharts (for Data Visualization)
- Lucide React (for Icons)

## ✨ Features

- **Cost Uniformity Engine:** Automatically normalizes diverse billing cycles (Monthly vs. Yearly) to calculate the **Total Monthly Burn Rate**.
- **Date Intersect Calculator:** Identifies upcoming renewals occurring within the next 7 days and flags them as urgent.
- **Interactive UI:** Instantly toggle subscriptions between 'Active' and 'Paused' directly from the dashboard. Paused subscriptions are removed from the active burn rate calculations.
- **Glassmorphism Design:** A premium, fully responsive modern dashboard utilizing dynamic animations, backdrop blurs, and styled with Tailwind CSS.
- **Multi-Currency Engine:** Instantly converts the entire dashboard's financial metrics into INR, USD, EUR, or GBP.
- **Advanced Export System:** One-click export of subscription data to CSV, Excel (`.xlsx`), and formatted PDF reports.
- **12-Month Predictive Analytics:** AI-style Area Chart that projects cumulative spending over the next 12 months based on active subscriptions.
- **High-Performance Architecture:** Implements Spring Boot `@Cacheable` to reduce database load and serve metrics instantly.
- **Automated Cron Jobs:** Background Spring `@Scheduled` tasks that scan for expiring subscriptions at midnight and trigger mock email alerts.
- **Zero-Setup Database:** Runs seamlessly using an embedded H2 database for out-of-the-box data persistence.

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
4. Access the dashboard at `http://localhost:5173`.

## 📂 Project Structure

- `/subscription-tracker-backend`: Contains the REST API, DTOs, Enums, Entities, and Business Logic services.
- `/subscription-tracker-frontend`: Contains the React UI components, Vite configuration, and API integration hooks.
