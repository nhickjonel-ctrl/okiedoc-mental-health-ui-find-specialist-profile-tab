import React from "react";
import {
    VideoIcon,
    PhoneIcon,
    ChatIcon,
} from "../../../components/icons/Icons";

const MODE_ICONS = { Video: VideoIcon, Voice: PhoneIcon, Chat: ChatIcon };

export default function Step2Mode({
    specialist,
    booking,
    updateBooking,
    onNext,
}) {
    const modes = specialist.modes || [];
    const canContinue = !!booking.mode;

    return (
        <div className="mh-step-card">
            <p className="mh-step-title">Consultation Mode</p>
            <p className="mh-step-sub">
                Choose how you'd like to meet with your specialist.
            </p>

            <div
                className="mh-mode-grid"
                style={{
                    gridTemplateColumns: "1fr 1fr",
                    gap: 12,
                    marginBottom: 22,
                }}
            >
                {modes.map((m) => {
                    const Icon = MODE_ICONS[m] || VideoIcon;
                    const selected = booking.mode === m;
                    return (
                        <div
                            key={m}
                            className={`mh-radio-option ${selected ? "selected" : ""}`}
                            style={{
                                flexDirection: "column",
                                alignItems: "center",
                                textAlign: "center",
                                gap: 6,
                            }}
                            onClick={() => updateBooking({ mode: m })}
                        >
                            <span className="mh-tag">{m}</span>
                            <span
                                className="mh-option-title"
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 6,
                                }}
                            >
                                <Icon /> {m}
                            </span>
                        </div>
                    );
                })}
            </div>

            <button
                className="mh-btn mh-btn-primary mh-btn-block"
                disabled={!canContinue}
                onClick={onNext}
            >
                Continue →
            </button>
        </div>
    );
}
