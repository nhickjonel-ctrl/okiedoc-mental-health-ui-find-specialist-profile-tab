import React from "react";
import { ClockIcon, MapPinIcon } from "../icons/Icons";
import StarRating from "./StarRating";

export default function SpecialistCard({ specialist, onSelect }) {
    const displayName = `${specialist.titlePrefix ? specialist.titlePrefix + " " : ""}${specialist.name}`;

    return (
        <div
            className="mh-card mh-spec-card"
            role="button"
            tabIndex={0}
            onClick={() => onSelect(specialist)}
            onKeyDown={(e) =>
                (e.key === "Enter" || e.key === " ") && onSelect(specialist)
            }
        >
            <div className="mh-spec-card-head">
                <img
                    className="mh-avatar"
                    src={specialist.avatar}
                    alt={displayName}
                    onError={(e) => {
                        e.currentTarget.style.visibility = "hidden";
                    }}
                />
                <div>
                    <p className="mh-spec-name">{displayName}</p>
                    <p className="mh-spec-specialty">{specialist.specialty}</p>
                    <StarRating
                        rating={specialist.rating}
                        reviews={specialist.reviews}
                        showValue={true}
                    />
                </div>
            </div>

            <div className="mh-meta-row">
                <ClockIcon /> {specialist.yearsExperience ?? 0} Years
            </div>
            <div className="mh-meta-row">
                <MapPinIcon /> {specialist.location || "Online Available"}
            </div>

            <div className="mh-mode-row">
                {(specialist.modes || []).map((mode) => (
                    <span className="mh-tag" key={mode}>
                        {mode}
                    </span>
                ))}
            </div>

            <div style={{ marginTop: 12 }}>
                <span className="mh-badge">
                    {specialist.availability || "Schedule Unavailable"}
                </span>
            </div>
        </div>
    );
}