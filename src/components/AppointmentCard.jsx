import "../styles/History.css";
import RatingStars from "./RatingStars";

export default function AppointmentCard({ appointment, onCancel, onRate }) {
  return (
    <div className={"appt-card appt-card-" + appointment.status}>
      <div className="appt-card-header">
        <div className="appt-ticket">
          <div className="appt-ticket-number">{appointment.ticketNumber}</div>
          <span className="appt-ticket-label">Ticket</span>
        </div>
        <span className={"appt-badge appt-badge-" + appointment.status}>
          {appointment.status}
        </span>
      </div>

      <p className="appt-card-time">
        {appointment.date} at {appointment.time}
      </p>

      {appointment.status === "booked" && (
        <button
          className="appt-cancel-btn"
          onClick={() => onCancel(appointment.id)}
        >
          Cancel
        </button>
      )}

      {appointment.status === "done" && (
        <RatingStars
          value={appointment.rating}
          onRate={(r) => onRate(appointment.id, r)}
        />
      )}
    </div>
  );
}
