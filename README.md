<div align="center">

# MediQueue

<h3>Smart Medical Appointment Booking &amp; Real-Time Queue Tracking</h3>

<p>Book a doctor slot via an interactive calendar, receive your ticket number, follow your live queue position across tabs, and get alerted right before your turn.</p>

</div>

---

## Overview

**MediQueue** eliminates clinic waiting-room uncertainty by connecting patients and clinic staff in one synchronized workflow. Authenticated users browse specialists, pick open calendar slots, track live queue progress, and rate completed visits—while clinic staff advance the line with a single click.

> [!NOTE]
> MediQueue runs completely out-of-the-box using a clean service-layer mock backend (`src/services/`) backed by `localStorage` (`auth.js` for users/sessions and `mockApi.js` for appointments/queues) with cross-tab `storage` sync—no external server setup required.

## How It Works

```mermaid
flowchart LR
    L["Sign In / Register<br/>(/login, /register)"] --> A["Book Slot<br/>(/book)"]
    A --> B["Ticket Issued<br/>(#1, #2, ...)"]
    B --> C["Live Queue<br/>(/queue)"]
    C --> D["Staff Calls Next<br/>(/staff)"]
    D --> E["Turn Alert<br/>(2 Ahead / Your Turn)"]
    E --> F["History & Rating<br/>(/history)"]

    style L fill:#f8fafc,stroke:#475569,color:#1e293b,stroke-width:2px
    style A fill:#e6f4f6,stroke:#0b5d6b,color:#0b5d6b,stroke-width:2px
    style B fill:#ecfdf5,stroke:#10b981,color:#065f46,stroke-width:2px
    style C fill:#eff6ff,stroke:#2563eb,color:#1e3a8a,stroke-width:2px
    style D fill:#0b5d6b,stroke:#084852,color:#ffffff,stroke-width:2px
    style E fill:#fffbeb,stroke:#f59e0b,color:#92400e,stroke-width:2px
    style F fill:#fdf2f8,stroke:#db2777,color:#831843,stroke-width:2px
```

## Features

| Area | Highlights |
| :--- | :--- |
| **Authentication & Protected Routes** | Full **Sign In** (`/login`) and **Register** (`/register`) flows validated with **Formik + Yup**, persistent sessions via `UserContextProvider`, navbar `UserMenu` with sign-out, and `ProtectedRoute` guarding all app routes. |
| **Doctor Discovery & Calendar** | Filter **7 specialists** by specialty, inspect ratings & slot durations (`15`, `20`, or `30 min`), and book open slots in a **FullCalendar TimeGrid** that respects working days/hours and blocks past or taken slots. |
| **Real-Time Live Queue** | Displays **Current Number**, **Your Ticket**, **Patients Ahead**, and **Estimated Wait** (`waiting × slotDuration`), polling every **3 seconds** and syncing instantly across open browser tabs. |
| **Clinic Staff Panel** | Dedicated `/staff` console per doctor and date with a **Call Next Patient** button that transitions appointments (`booked → in-progress → done`) and updates patient views live. |
| **Smart Turn Notifications** | Opt-in browser push alerts + 5-second in-page toast banners triggered **once** when **2 patients remain ahead** and again when **it is your turn next** (with graceful fallback when denied/unsupported). |
| **History, Cancel & Ratings** | Separates **Upcoming** and **Past** visits with color-coded status badges (`booked`, `in-progress`, `done`, `cancelled`), instant slot-freeing cancellation, and **1–5 star doctor ratings** that dynamically update doctor averages. |

## Screenshots

<table>
  <tr>
    <td align="center" width="50%">
      <strong>Sign In (<code>/login</code>)</strong><br/><br/>
      <img src="docs/screenshots/login.png" alt="Sign In Page" width="100%" />
      <br/><sub>Email &amp; password authentication with Formik + Yup validation</sub>
    </td>
    <td align="center" width="50%">
      <strong>Create Account (<code>/register</code>)</strong><br/><br/>
      <img src="docs/screenshots/register.png" alt="Create Account Page" width="100%" />
      <br/><sub>User registration with name, email, phone &amp; password confirmation</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <strong>Interactive Slot Calendar (<code>/book</code>)</strong><br/><br/>
      <img src="docs/screenshots/booking-calendar.png" alt="Interactive Slot Calendar" width="100%" />
      <br/><sub>Green available slots vs. grey booked slots respecting working hours</sub>
    </td>
    <td align="center" width="50%">
      <strong>Live Queue Tracker (<code>/queue</code>)</strong><br/><br/>
      <img src="docs/screenshots/live-queue.png" alt="Live Queue Tracker" width="100%" />
      <br/><sub>Live serving ticket, patients ahead, wait time & proximity alerts</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <strong>Staff Queue Management (<code>/staff</code>)</strong><br/><br/>
      <img src="docs/screenshots/staff-panel.png" alt="Staff Queue Panel" width="100%" />
      <br/><sub>One-click patient progression synced immediately across tabs</sub>
    </td>
    <td align="center" width="50%">
      <strong>History, Alerts & Ratings (<code>/history</code>)</strong><br/><br/>
      <img src="docs/screenshots/history-ratings.png" alt="Appointment History and Ratings" width="100%" />
      <br/><sub>Status-badged visits, notification indicator, cancel & 5-star ratings</sub>
    </td>
  </tr>
</table>

## Routes & Tech Stack

| Route | Access | Purpose | Key Components |
| :--- | :--- | :--- | :--- |
| `/login` | Public | Sign in with email and password validation | `Login`, `FormField` |
| `/register` | Public | Create a new user account (name, email, phone, password) | `Register`, `FormField` |
| `/book` | Protected | Browse doctors, filter by specialty, pick a calendar slot & confirm | `SpecialtyFilter`, `DoctorList`, `DoctorCard`, `SlotCalendar`, `BookingConfirmModal` |
| `/queue` | Protected | Track current serving ticket, patients ahead & estimated wait | `QueueStatusCard` |
| `/history` | Protected | View upcoming/past appointments, manage alerts, cancel & rate | `AppointmentCard`, `RatingStars`, `useQueueNotifications` |
| `/staff` | Protected | Call the next patient and manage the active clinic queue | `StaffPanel` |

**Core Dependencies:** React `19.3` • Vite `8.3` • React Router `7.18` • Bootstrap `5.3` • FullCalendar `6.1` (`@fullcalendar/react`, `timegrid`, `daygrid`, `interaction`) • Formik `2.4` • Yup `1.7` • Browser Notification API.

## Project Structure

```text
src/
├── components/   # Reusable UI (ProtectedRoute, UserMenu, FormField, SlotCalendar, BookingConfirmModal, QueueStatusCard, StaffPanel, AppointmentCard, RatingStars, ...)
├── context/      # userContext & UserContextProvider (session state and auth actions)
├── hooks/        # useQueueNotifications (permission, proximity triggers, 5s toast fallback)
├── pages/        # Route views: Login, Register, Book, Queue, History, Staff
├── services/     # Single source of truth (auth.js, mockApi.js, storage.js, models.js, mockData.js)
└── styles/       # Brand theme tokens (#0b5d6b teal palette) & History card styles
```

> [!TIP]
> Components never touch `localStorage` directly—all reads, writes, and cross-tab subscriptions go through [`src/services`](src/services/README.md), making backend integration a one-line swap in [`src/services/index.js`](src/services/index.js).

## Getting Started

```bash
# 1. Clone the repository
git clone https://github.com/janajona-bayoumi/DEPI-final-project.git
cd DEPI-final-project

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open the local URL printed in your terminal (typically `http://localhost:5173`).

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Vite dev server with Hot Module Replacement |
| `npm run build` | Build production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the codebase |

## Demo Walkthrough

1. **Create an account & sign in:** Open `/register` to create an account (validated with Formik + Yup), then sign in at `/login` to unlock the protected routes.
2. **Book slots:** Open `/book`, filter by specialty (e.g., `Cardiology`), select a doctor, and book 3–4 consecutive future slots on the same day.
3. **Watch the queue:** After confirming, you are redirected to `/queue` with your ticket pre-filled.
4. **Enable notifications:** Open `/history` in a **second tab** and click **Enable notifications**.
5. **Call patients:** Open `/staff` in a third tab, pick the **same doctor and date**, and click **Call Next Patient** repeatedly—watch `/queue` and `/history` update live without refreshing, firing **"2 patients ahead of you"** and **"It's your turn next"** alerts.
6. **Rate & cancel:** Rate completed (`done`) appointments `1–5` stars to update the doctor's rating on `/book`, or cancel an upcoming visit to watch its slot immediately reopen on the calendar.

> [!IMPORTANT]
> Browser notifications require `localhost` or **HTTPS** and work while the tab remains open. To reset all demo data: open DevTools (`F12`) → **Application** → **Local Storage** → **Clear**, then refresh.

## Team

| Member | Role | Key Contributions |
| :--- | :--- | :--- |
| **Jana Bayoumi** | Lead & Foundation | Repository setup, routing, layout, global theme, integration & deployment |
| **Mazen Osama** | Services & Data Layer | Mock doctors, async services API, `localStorage` persistence & cross-tab sync |
| **Mostafa** | Doctor Browsing | Specialty filter, doctor cards/grid, loading & empty states |
| **Ahmed Reda** | Calendar & Booking | FullCalendar slot picker, working hours & booking confirmation modal |
| **Habiba Nashat** | Queue & Staff Operations | Live queue tracker page, wait-time calculations & staff control panel |
| **Tasneem Adel** | Auth, History & Notifications | Sign in/register, protected routes, appointment history, ratings, notifications & QA |
