import { useState } from "react";
import "./StarRating.css";

function StarRating() {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);

  return (
    <div className="rating-container">

      <div className="stars">
        {[1, 2, 3, 4, 5].map((star) => {
          return (
            <span
              key={star}
              className={
                star <= (hover || rating)
                  ? "star active"
                  : "star"
              }
              onMouseEnter={() => setHover(star)}
              onMouseLeave={() => setHover(0)}
              onClick={() => setRating(star)}
            >
              ★
            </span>
          );
        })}
      </div>

      <p className="rating-text">
        Selected Rating: {rating}
      </p>

    </div>
  );
}

export default StarRating;