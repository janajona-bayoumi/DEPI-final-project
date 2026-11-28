import "../styles/History.css";

export default function RatingStars({ value, onRate }) {
  return (
    <div className="rating-stars">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          aria-label={`Rate ${star} out of 5`}
          className={
            "rating-star" + (star <= (value || 0) ? " rating-star-filled" : "")
          }
          onClick={() => onRate(star)}
        >
          {star <= (value || 0) ? "★" : "☆"}
        </button>
      ))}
    </div>
  );
}
