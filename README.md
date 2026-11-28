<div align="center">

# MediQueue

### Smart Medical Appointment Booking & Real-Time Queue Tracking

*Book a doctor slot via an interactive calendar, receive your ticket number, follow your live queue position across tabs, and get alerted right before your turn.*

<p>
  <img src="https://img.shields.io/badge/%20-0b5d6b?style=for-the-badge&logo=react&logoColor=61DAFB" height="32" alt="React 19" title="React 19" />
  <img src="https://img.shields.io/badge/%20-646CFF?style=for-the-badge&logo=vite&logoColor=white" height="32" alt="Vite 8" title="Vite 8" />
  <img src="https://img.shields.io/badge/%20-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white" height="32" alt="React Router 7" title="React Router 7" />
  <img src="https://img.shields.io/badge/%20-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white" height="32" alt="Bootstrap 5" title="Bootstrap 5" />
  <img src="https://img.shields.io/badge/%20-198754?style=for-the-badge&logo=googlecalendar&logoColor=white" height="32" alt="FullCalendar 6" title="FullCalendar 6" />
</p>

<p>
  <a href="#features"><img src="https://img.shields.io/badge/Features-0b5d6b?style=flat-square" alt="Features" /></a>
  <a href="#screenshots"><img src="https://img.shields.io/badge/Screenshots-0b5d6b?style=flat-square" alt="Screenshots" /></a>
  <a href="#how-it-works"><img src="https://img.shields.io/badge/How_It_Works-0b5d6b?style=flat-square" alt="How It Works" /></a>
  <a href="#getting-started"><img src="https://img.shields.io/badge/Getting_Started-0b5d6b?style=flat-square" alt="Getting Started" /></a>
  <a href="#demo-walkthrough"><img src="https://img.shields.io/badge/Demo-0b5d6b?style=flat-square" alt="Demo" /></a>
  <a href="#team"><img src="https://img.shields.io/badge/Team-0b5d6b?style=flat-square" alt="Team" /></a>
</p>

</div>

---

## Overview

**MediQueue** eliminates clinic waiting-room uncertainty by connecting patients and clinic staff in one synchronized workflow. Patients browse specialists, pick open calendar slots, track live queue progress, and rate completed visits—while clinic staff advance the line with a single click.

> [!NOTE]
> MediQueue runs completely out-of-the-box using a clean service-layer mock backend (`src/services/`) backed by `localStorage` and cross-tab `storage` events—no external server setup required to run the full experience.

---

## How It Works

```mermaid
flowchart LR
    A["Book Slot<br/>(/book)"] --> B["Ticket Issued<br/>(#1, #2, ...)"]
    B --> C["Live Queue<br/>(/queue)"]
    C --> D["Staff Calls Next<br/>(/staff)"]
    D --> E["Turn Alert<br/>(2 Ahead / Your Turn)"]
    E --> F["History & Rating<br/>(/history)"]

    style A fill:#e6f4f6,stroke:#0b5d6b,color:#0b5d6b,stroke-width:2px
    style B fill:#ecfdf5,stroke:#10b981,color:#065f46,stroke-width:2px
    style C fill:#eff6ff,stroke:#2563eb,color:#1e3a8a,stroke-width:2px
    style D fill:#0b5d6b,stroke:#084852,color:#ffffff,stroke-width:2px
    style E fill:#fffbeb,stroke:#f59e0b,color:#92400e,stroke-width:2px
    style F fill:#fdf2f8,stroke:#db2777,color:#831843,stroke-width:2px
```

---

## Features

| Area | Highlights |
| :--- | :--- |
| **Doctor Discovery & Calendar** | Filter **7 specialists** by specialty, inspect ratings & slot durations (`15`, `20`, or `30 min`), and book open slots in a **FullCalendar TimeGrid** that respects working days/hours and blocks past or taken slots. |
| **Real-Time Live Queue** | Displays **Current Number**, **Your Ticket**, **Patients Ahead**, and **Estimated Wait** (`waiting × slotDuration`), polling every **3 seconds** and syncing instantly across open browser tabs. |
| **Clinic Staff Panel** | Dedicated `/staff` console per doctor and date with a **Call Next Patient** button that transitions appointments (`booked → in-progress → done`) and updates patient views live. |
| **Smart Turn Notifications** | Opt-in browser push alerts + 5-second in-page toast banners triggered **once** when **2 patients remain ahead** and again when **it is your turn next** (with graceful fallback when denied/unsupported). |
| **History, Cancel & Ratings** | Separates **Upcoming** and **Past** visits with color-coded status badges (`booked`, `in-progress`, `done`, `cancelled`), instant slot-freeing cancellation, and **1–5 star doctor ratings** that dynamically update doctor averages. |

---

## Screenshots

<table>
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

---

## Routes & Tech Stack

| Route | Purpose | Key Components |
| :--- | :--- | :--- |
| `/book` | Browse doctors, filter by specialty, pick a calendar slot & confirm | `SpecialtyFilter`, `DoctorList`, `DoctorCard`, `SlotCalendar`, `BookingConfirmModal` |
| `/queue` | Track current serving ticket, patients ahead & estimated wait | `QueueStatusCard` |
| `/history` | View upcoming/past appointments, manage alerts, cancel & rate | `AppointmentCard`, `RatingStars`, `useQueueNotifications` |
| `/staff` | Call the next patient and manage the active clinic queue | `StaffPanel` |

**Core Dependencies:** React `19.3` • Vite `8.3` • React Router `7.18` • Bootstrap `5.3` • FullCalendar (`@fullcalendar/react`, `timegrid`, `daygrid`, `interaction`) • Browser Notification API.

---

## Project Structure

```text
src/
├── components/   # Reusable UI (SlotCalendar, BookingConfirmModal, QueueStatusCard, StaffPanel, AppointmentCard, RatingStars, ...)
├── hooks/        # useQueueNotifications (permission, proximity triggers, 5s toast fallback)
├── pages/        # Route views: Book, Queue, History, Staff
├── services/     # Single source of truth for data (mockApi, storage, models, mockData)
└── styles/       # Brand theme tokens (#0b5d6b teal palette) & History card styles
```

> [!TIP]
> Components never touch `localStorage` directly—all reads, writes, and cross-tab subscriptions go through [`src/services`](src/services/README.md), making backend integration a one-line swap in [`src/services/index.js`](src/services/index.js).

---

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

---

## Demo Walkthrough

1. **Book slots:** Open `/book`, filter by specialty (e.g., `Cardiology`), select a doctor, and book 3–4 consecutive future slots on the same day.
2. **Watch the queue:** After confirming, you are redirected to `/queue` with your ticket pre-filled.
3. **Enable notifications:** Open `/history` in a **second tab** and click **Enable notifications**.
4. **Call patients:** Open `/staff` in a third tab, pick the **same doctor and date**, and click **Call Next Patient** repeatedly—watch `/queue` and `/history` update live without refreshing, firing **"2 patients ahead of you"** and **"It's your turn next"** alerts.
5. **Rate & cancel:** Rate completed (`done`) appointments `1–5` stars to update the doctor's rating on `/book`, or cancel an upcoming visit to watch its slot immediately reopen on the calendar.

> [!IMPORTANT]
> Browser notifications require `localhost` or **HTTPS** and work while the tab remains open. To reset all demo data: open DevTools (`F12`) → **Application** → **Local Storage** → **Clear**, then refresh.

---

## Team

| Member | Role | Key Contributions |
| :--- | :--- | :--- |
| **Jana Bayoumi** | Lead & Foundation | Repository setup, routing, layout, global theme, integration & deployment |
| **Mazen Osama** | Services & Data Layer | Mock doctors, async services API, `localStorage` persistence & cross-tab sync |
| **Mostafa** | Doctor Browsing | Specialty filter, doctor cards/grid, loading & empty states |
| **Ahmed Reda** | Calendar & Booking | FullCalendar slot picker, working hours & booking confirmation modal |
| **Habiba Nashat** | Queue & Staff Operations | Live queue tracker page, wait-time calculations & staff control panel |
| **Tasneem Adel** | History, Ratings & Notifications | History view, appointment cards, 5-star ratings, `useQueueNotifications` hook, QA & docs |
