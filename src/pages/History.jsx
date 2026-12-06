import { useState, useEffect } from "react";
import {
  getAppointments,
  getDoctors,
  subscribe,
  cancelAppointment,
  rateAppointment,
} from "../services";
import useQueueNotifications from "../hooks/useQueueNotifications";
import AppointmentCard from "../components/AppointmentCard";

function getTodayDate() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export default function History() {
  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [doctorFilter, setDoctorFilter] = useState("all");

  useEffect(() => {
    const load = () => getAppointments().then(setAppointments);
    load();
    const timer = setInterval(load, 3000);
    const unsubscribe = subscribe(load);
    return () => {
      clearInterval(timer);
      unsubscribe();
    };
  }, []);

  useEffect(() => {
    getDoctors().then(setDoctors);
  }, []);

  const doctorOf = (id) => doctors.find((d) => d.id === id);
  const today = getTodayDate();

  // الموعد النشط: لسه ما خلصش، وتاريخه النهاردة أو بعده
  const isActive = (a) =>
    (a.status === "booked" || a.status === "in-progress") && a.date >= today;

  // الإشعارات بتتابع أقرب موعد نشط، ومش بتتأثر بالفلتر
  const next = appointments.find(isActive);
  const nextDoctor = next ? doctorOf(next.doctorId) : undefined;

  const { permission, enable, toast, clearToast, waiting } =
    useQueueNotifications({
      appointmentId: next?.id,
      doctorId: next?.doctorId,
      date: next?.date,
      ticketNumber: next?.ticketNumber,
      status: next?.status,
      doctorName: nextDoctor?.name,
    });

  // القوايم المعروضة حسب فلتر الدكتور
  const visible =
    doctorFilter === "all"
      ? appointments
      : appointments.filter((a) => a.doctorId === doctorFilter);
  const upcoming = visible.filter(isActive);
  const past = visible.filter((a) => !isActive(a));

  const handleCancel = async (id) => {
    const result = await cancelAppointment(id);
    if (!result.ok) alert("Could not cancel: " + result.error);
    getAppointments().then(setAppointments);
  };

  const handleRate = async (id, rating) => {
    const result = await rateAppointment(id, rating);
    if (!result.ok) alert("Could not rate: " + result.error);
    getAppointments().then(setAppointments);
  };

  return (
    <main className="min-vh-100 bg-light py-5">
      <div className="container">
        <div className="mb-4">
          <span className="text-primary fw-bold small">PATIENT RECORDS</span>
          <h2 className="fw-bold mt-2 mb-1">Appointment History</h2>
          <p className="text-secondary mb-0">
            Track your upcoming visits, cancel bookings, and rate your doctors.
          </p>
        </div>

        {toast && (
          <div
            className={`history-toast history-toast-${toast.type}`}
            role="status"
            aria-live="polite"
          >
            <div className="history-toast-icon">
              {toast.type === "turn" ? "✓" : toast.type === "next" ? "→" : "⌛"}
            </div>

            <div className="history-toast-content">
              <h6>{toast.title}</h6>
              <p>{toast.message}</p>
            </div>

            <button
              type="button"
              className="history-toast-close"
              onClick={clearToast}
              aria-label="Close notification"
            >
              ×
            </button>
          </div>
        )}

        <div className="history-queue-card">
          {next ? (
            <>
              <div className="history-queue-main">
                <div className="history-queue-doctor">
                  {nextDoctor?.name || "Your appointment"}
                </div>
                <span className="history-queue-ticket">
                  Ticket #{next.ticketNumber}
                </span>
              </div>

              {waiting !== null && (
                <span className="history-queue-wait">
                  {waiting} {waiting === 1 ? "patient" : "patients"} ahead
                </span>
              )}
            </>
          ) : (
            <span className="history-queue-empty">No active appointment</span>
          )}

          {permission === "default" && (
            <button className="notify-enable-btn" onClick={enable}>
              Enable notifications
            </button>
          )}
        </div>

        <div className="history-filter">
          <label
            htmlFor="doctorFilter"
            className="form-label small fw-semibold"
          >
            Doctor
          </label>
          <select
            id="doctorFilter"
            className="form-select"
            value={doctorFilter}
            onChange={(e) => setDoctorFilter(e.target.value)}
          >
            <option value="all">All doctors</option>
            {doctors.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name} ({d.specialty})
              </option>
            ))}
          </select>
        </div>

        <h3 className="history-title">Upcoming</h3>
        {upcoming.length === 0 && (
          <p className="history-empty">No upcoming appointments.</p>
        )}
        <div className="history-grid">
          {upcoming.map((a) => (
            <AppointmentCard
              key={a.id}
              appointment={a}
              doctor={doctorOf(a.doctorId)}
              onCancel={handleCancel}
            />
          ))}
        </div>

        <h3 className="history-title">Past</h3>
        {past.length === 0 && (
          <p className="history-empty">No past appointments.</p>
        )}
        <div className="history-grid">
          {past.map((a) => (
            <AppointmentCard
              key={a.id}
              appointment={a}
              doctor={doctorOf(a.doctorId)}
              onRate={handleRate}
            />
          ))}
        </div>
      </div>
    </main>
  );
}
