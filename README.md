# MediQueue

A modern medical appointment booking and live queue tracking system, built with React and Vite.

Patients book a slot with a doctor through a calendar, receive a ticket number, follow their place in the queue in real time, and get notified when their turn is close. Clinic staff call the next patient with a single click.

## Core flow

```
Book via calendar → Ticket number → Live queue → Staff calls next → Notification when your turn is near
```

## Features

- **Booking:** filter doctors by specialty, pick a doctor, choose a slot in a FullCalendar week view (working hours respected, past and already-booked slots blocked), confirm and receive a ticket.
- **Live queue:** current number, your ticket, patients ahead, and estimated wait. Updates every 3 seconds and syncs across browser tabs.
- **Staff panel:** a "Call Next Patient" button that updates every patient's queue instantly.
- **Notifications:** browser notification plus an in-page message when 2 patients are ahead of you, and again when it is your turn.
- **History and rating:** upcoming and past appointments with status badges, cancel upcoming appointments (the slot becomes free again), and rate a doctor from 1 to 5 stars.

## Pages

| Route      | Purpose                                                  |
| ---------- | -------------------------------------------------------- |
| `/book`    | Browse doctors, pick a slot, confirm the booking         |
| `/queue`   | Follow your place in the live queue                      |
| `/history` | Appointment history, cancellation, rating, notifications |
| `/staff`   | Staff panel to call the next patient                     |

## Tech stack

- React + Vite
- React Router
- Bootstrap
- FullCalendar (`@fullcalendar/react`, `timegrid`, `daygrid`, `interaction`)
- Browser Notification API
- `localStorage` as a mock backend

## Getting started

```bash
git clone https://github.com/janajona-bayoumi/DEPI-final-project.git
cd DEPI-final-project
npm install
npm run dev
```

Then open the local URL printed in the terminal (usually `http://localhost:5173`).

## Project structure

```
src/
  components/   Reusable UI (AppointmentCard, RatingStars, SlotCalendar, StaffPanel, ...)
  pages/        The four routes (Book, Queue, History, Staff)
  services/     Single source of truth for data (mock API on localStorage)
  hooks/        useQueueNotifications
  styles/       Global and page styles
  utils/        Helpers (slot generation, ...)
```

All data access goes through `src/services`. Components never read or write `localStorage` directly. See `src/services/README.md` for the full API (function signatures, models, and error codes).

## Notifications

Notifications are handled by the `useQueueNotifications` hook (`src/hooks/useQueueNotifications.js`).

- Permission is requested **only when the user clicks** "Enable notifications".
- A message is sent when **2 patients are ahead** of you, and another when **it is your turn**. Each one is sent **once only**.
- The "your turn" message is sent only after the queue has actually started (someone has been called).
- The message is **always shown inside the page** and disappears after 5 seconds. The browser notification is sent in addition when permission is granted.
- If permission is denied or the browser does not support notifications, the in-page message is the fallback, and the page shows "Notifications unavailable".

**Important limitations**

- Notifications work **while the tab is open** (this project does not use a server or push service).
- Browser notifications require `localhost` or an **HTTPS** page.
- The hook is currently used in the **History** page.

## Demo data

The app runs on mock data stored in the browser's `localStorage`, so it is private to each browser and is not shared between devices.

- There are 7 sample doctors with different specialties, slot durations, and working days. No doctor works on Fridays or Saturdays.
- Past times cannot be booked, so book a slot that has not passed yet.
- Ticket numbers start at 1 for each doctor on each date.

**To reset all data:** open DevTools (`F12`) → **Application** → **Local Storage** → select the site → **Clear**, then refresh the page.

## Demo scenario

1. Reset the data (see above).
2. Open `/book`, filter by a specialty, pick a doctor, and choose a free slot in the calendar. Confirm the booking. You are redirected to `/queue` with your ticket number. Book a few slots with the same doctor on the same date so there is a queue.
3. Open `/history` in a second tab. Click **Enable notifications** and allow them.
4. Open `/staff`, select the **same doctor and date**, and click **Call Next Patient**.
5. Watch `/queue` and `/history` update without a reload. When 2 patients are left, and again when it is your turn, a message appears in the page and a browser notification is sent.
6. Call the next patient again until your appointment becomes **done**. It moves to **Past** in `/history`, where you can rate it from 1 to 5 stars.
7. Cancel an upcoming appointment, then book the same slot again to show that the slot is freed.

## Team

| Member        | Role                           | Responsibility                                                                     |
| ------------- | ------------------------------ | ---------------------------------------------------------------------------------- |
| Jana Bayoumi  | Lead and foundation            | Repository, routing, layout, global styles, integration, deployment                |
| Mazen Osama   | Services and data              | Mock doctors, services API, localStorage layer                                     |
| Mostafa       | Doctor browsing                | Specialty filter, doctor list, slot generation helper                              |
| Ahmed Reda    | Calendar and booking           | FullCalendar slot picker, booking confirmation                                     |
| Habiba Nashat | Queue and staff                | Live queue page, staff panel                                                       |
| Tasneem Adel  | History, rating, notifications | History page, appointment cards, rating stars, notifications hook, testing, README |

