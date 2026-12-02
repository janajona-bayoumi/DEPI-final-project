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

export default function History() {
  const [appointments, setAppointments] = useState([]);

  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    getDoctors().then(setDoctors);
  }, []);

  const doctorOf = (id) => doctors.find((d) => d.id === id);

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

  const upcoming = appointments.filter(
    (a) => a.status === "booked" || a.status === "in-progress",
  );
  const past = appointments.filter(
    (a) => a.status === "done" || a.status === "cancelled",
  );

  const next = upcoming[0];
  const { permission, enable, toast, clearToast, waiting, currentNumber } =
    useQueueNotifications({
      doctorId: next?.doctorId,
      date: next?.date,
      ticketNumber: next?.ticketNumber,
    });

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
          <div className="history-toast" onClick={clearToast}>
            {toast}
          </div>
        )}

        <div className="history-notify">
          {next ? (
            <div className="notify-info">
              <div className="notify-count">
                <div className="notify-count-number">
                  {currentNumber > 0 ? `#${currentNumber}` : "-"}
                </div>
                <span className="notify-count-label">
                  {currentNumber > 0 ? "Now serving" : "Queue not started"}
                </span>
              </div>

              <div className="notify-count">
                <div className="notify-count-number">#{next.ticketNumber}</div>
                <span className="notify-count-label">Your ticket</span>
              </div>

              <div className="notify-count">
                <div className="notify-count-number">
                  {waiting === null ? "-" : waiting}
                </div>
                <span className="notify-count-label">People ahead of you</span>
              </div>
            </div>
          ) : (
            <span className="notify-count-label">No active ticket</span>
          )}

          <div className="notify-status">
            {permission === "default" && (
              <button className="notify-enable-btn" onClick={enable}>
                Enable notifications
              </button>
            )}
            {permission === "granted" && (
              <span className="notify-pill notify-pill-on">
                Notifications on
              </span>
            )}
            {(permission === "denied" || permission === "unsupported") && (
              <span className="notify-pill notify-pill-off">
                Notifications unavailable
              </span>
            )}
          </div>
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
