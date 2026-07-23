import React, { useMemo } from "react";
import { StarIcon } from "../icons/Icons";

export default function StarRating({ reviews = [], showValue = false }) {
    const validReviews = Array.isArray(reviews) ? reviews : [];

    const { computedRating, count } = useMemo(() => {
        if (validReviews.length === 0) return { computedRating: 0, count: 0 };
        const sum = validReviews.reduce(
            (acc, rev) => acc + (Number(rev.rating) || 0),
            0
        );
        return { computedRating: sum / validReviews.length, count: validReviews.length };
    }, [validReviews]);

    const safeRating = Math.min(5, Math.max(0, computedRating));
    const full = Math.floor(safeRating);

    if (count === 0) {
        return <span className="mh-rating-row mh-no-rating">No reviews yet</span>;
    }

    return (
        <span className="mh-rating-row">
            {Array.from({ length: 5 }).map((_, i) => (
                <StarIcon key={i} filled={i < full} />
            ))}
            {showValue && <strong className="mh-rating-value">{safeRating.toFixed(1)}</strong>}
        </span>
    );
}