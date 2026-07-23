import React from "react";
import StarRating from "./StarRating";

export default function ReviewsTab({ specialist }) {
    const reviews = specialist.reviews || [];

    return (
        <div className="mh-reviews-tab">
            <p className="mh-reviews-disclaimer">
                Reviews are from verified OkieDoc+ patients. Patient names are
                abbreviated to protect privacy.
            </p>

            {reviews.length === 0 && (
                <p className="mh-no-reviews">No reviews yet for this specialist.</p>
            )}

            {reviews.map((review) => (
                <div key={review.id} className="mh-review-card">
                    <div className="mh-review-head">
                        <div className="mh-review-avatar">{review.initials}</div>
                        <div>
                            <p className="mh-review-label">{review.label}</p>
                            {/* Pass ONLY this review's own rating — no array */}
                            <StarRating rating={review.rating} reviews={[review]} showValue={true} />
                        </div>
                    </div>
                    <p className="mh-review-text">"{review.text}"</p>
                </div>
            ))}
        </div>
    );
}