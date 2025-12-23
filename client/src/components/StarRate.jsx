import React, { useState } from "react";
// import { FaStar } from "react-icons/fa";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";

const StarRate = () => {
  const [rating, setRating] = useState(null);
  const [ratecolor, setColor] = useState(null);
  return (
    <div
      style={{
        display: "flex",
        gap: "8px",
        flexDirection: "row",
        cursor: "pointer",
      }}
    >
      {[...Array(5)].map((star, index) => {
        const currentRate = index + 1;
        return (
          <label key={index}>
            {/* <input
              type="radio"
              name="rate"
              value={currentRate}
              onClick={() => setRating(currentRate)}
            /> */}
            <FontAwesomeIcon
              onClick={() => {  setRating(currentRate) ; console.log(currentRate) } }
              icon={faStar}
              size={50}
              color={currentRate <= (ratecolor || rating) ? "gold" : "grey"}
            />
          </label>
        );
      })}
    </div>
  );
};

export default StarRate;
