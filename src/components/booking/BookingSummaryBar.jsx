import React from "react";
import { VideoIcon, PhoneIcon, ChatIcon, ClockIcon } from "../icons/Icons";

const MODE_ICONS = {
    Video: VideoIcon,
    Voice: PhoneIcon,
    Chat: ChatIcon,
    "Face-to-Face": ClockIcon,
};

export default function BookingSummaryBar({ specialist, mode, time }) {
    const displayName = `${specialist.titlePrefix ? specialist.titlePrefix + " " : ""}${specialist.name}`;
    const ModeIcon = MODE_ICONS[mode] || VideoIcon;

    return (
        <div className="mh-card mh-summary-bar">
            <div className="mh-summary-left">
                <img
                    className="mh-summary-avatar"
                    src={specialist.avatar}
                    alt={displayName}
                />
                <div>
                    <p className="mh-summary-name">{displayName}</p>
                    <p className="mh-summary-specialty">
                        {specialist.specialty}
                    </p>
                </div>
            </div>
            <div className="mh-summary-right">
                {mode && (
                    <span
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 4,
                            color: "var(--mh-primary-dark)",
                            fontWeight: 600,
                        }}
                    >
                        <ModeIcon /> {mode}
                    </span>
                )}
                {time && (
                    <span
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 4,
                        }}
                    >
                        <ClockIcon /> {time}
                    </span>
                )}
            </div>
        </div>
    );
}
