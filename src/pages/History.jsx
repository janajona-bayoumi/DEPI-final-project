import { useState, useEffect } from "react";
import {
  getAppointments,
  subscribe,
  cancelAppointment,
  rateAppointment,
} from "../services";
import useQueueNotifications from "../hooks/useQueueNotifications";
import AppointmentCard from "../components/AppointmentCard";
import { bookSlot, callNext, resetDemoData } from "../services";
window.bookSlot = bookSlot;
window.callNext = callNext;
window.resetDemoData = resetDemoData;

export default function History() {
  const [appointments, setAppointments] = useState([]);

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

  // الـ hook بيتابع أول موعد قادم تلقائياً
  const next = upcoming[upcoming.length - 1];
  const { permission, enable, toast, clearToast, waiting } =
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
    <div className="history-page">
      {toast && (
        <div className="history-toast" onClick={clearToast}>
          {toast}
        </div>
      )}

      <div className="history-notify">
        {next ? (
          <div className="notify-count">
            <div className="notify-count-number">
              {waiting === null ? "-" : waiting}
            </div>
            <span className="notify-count-label">People ahead of you</span>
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
            <span className="notify-pill notify-pill-on">Notifications on</span>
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
          <AppointmentCard key={a.id} appointment={a} onCancel={handleCancel} />
        ))}
      </div>

      <h3 className="history-title">Past</h3>
      {past.length === 0 && (
        <p className="history-empty">No past appointments.</p>
      )}
      <div className="history-grid">
        {past.map((a) => (
          <AppointmentCard key={a.id} appointment={a} onRate={handleRate} />
        ))}
      </div>
    </div>
  );
}
