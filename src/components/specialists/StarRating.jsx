import React from "react";
import { StarIcon } from "../icons/Icons";

export default function StarRating({ rating = 0, showValue = true }) {
    const full = Math.round(rating);
    return (
        <span className="mh-rating-row">
            {Array.from({ length: 5 }).map((_, i) => (
                <StarIcon key={i} filled={i < full} />
            ))}
            {showValue && <strong>{rating.toFixed(1)}</strong>}
        </span>
    );
}
