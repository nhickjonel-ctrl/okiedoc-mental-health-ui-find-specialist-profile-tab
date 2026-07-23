// BookingSidebar.jsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    ChatIcon,
    HomeIcon,
    LockIcon,
    PhoneIcon,
    VideoIcon,
} from "../icons/Icons";

const MODE_OPTIONS = [
    { id: "Video", label: "Video", icon: VideoIcon },
    { id: "Voice", label: "Voice", icon: PhoneIcon },
    { id: "Chat", label: "Chat", icon: ChatIcon },
    { id: "Face-to-Face", label: "Face-to-Face", icon: HomeIcon },
];

function nextDays(count) {
    const days = [];
    const today = new Date();
    for (let i = 0; i < count; i++) {
        const d = new Date(today);
        d.setDate(today.getDate() + i);
        days.push(d);
    }
    return days;
}

export default function BookingSidebar({
    specialist,
    onRequestCallback,
    selectedSchedule,
}) {
    const availableModes = specialist?.modes?.length
        ? specialist.modes
        : ["Video"];
    const [mode, setMode] = useState(availableModes[0]);
    const dates = nextDays(7);
    const [selectedDate, setSelectedDate] = useState(0);
    const navigate = useNavigate();

    const selectedDateValue = selectedSchedule?.date
        ? new Date(selectedSchedule.date)
        : dates[selectedDate];
    const selectedTimeValue = selectedSchedule?.time || null;

    useEffect(() => {
        if (!selectedSchedule?.date) return;
        const selectedDateString = new Date(
            selectedSchedule.date,
        ).toDateString();
        const matchingIndex = dates.findIndex(
            (d) => d.toDateString() === selectedDateString,
        );
        if (matchingIndex >= 0) {
            setSelectedDate(matchingIndex);
        }
    }, [selectedSchedule?.date, dates]);

    const handleSelectModeAndTime = () => {
        if (!specialist) return;
        navigate(`/specialists/${specialist.id}/book`, {
            state: {
                mode,
                date: selectedDateValue?.toISOString(),
                time: selectedTimeValue,
            },
        });
    };

    // Format the selected time display
    const formatSelectedTime = () => {
        if (!selectedTimeValue) return null;

        const dateObj = selectedSchedule?.date
            ? new Date(selectedSchedule.date)
            : dates[selectedDate];

        if (!dateObj) return selectedTimeValue;

        const formattedDate = dateObj.toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
        });

        return `${selectedTimeValue} on ${formattedDate}`;
    };

    const selectedDisplay = formatSelectedTime();

    return (
        <div className="mh-card mh-sidebar">
            <p className="mh-sidebar-title">Book a Consultation</p>
            <p className="mh-sidebar-sub">
                Consultation Fee — shown at checkout after service selection.
            </p>

            <span className="mh-field-label">Consultation Mode</span>
            <div className="mh-mode-grid">
                {MODE_OPTIONS.filter((m) => availableModes.includes(m.id)).map(
                    (m) => {
                        const Icon = m.icon;
                        return (
                            <button
                                key={m.id}
                                className={`mh-option-btn ${mode === m.id ? "active" : ""}`}
                                onClick={() => setMode(m.id)}
                                type="button"
                            >
                                <Icon /> {m.label}
                            </button>
                        );
                    },
                )}
            </div>

            <span className="mh-field-label">Preferred Date</span>
            <div className="mh-date-row">
                {dates.slice(0, 6).map((d, i) => {
                    const isActive =
                        selectedDateValue &&
                        selectedDateValue.toDateString() === d.toDateString();
                    return (
                        <button
                            key={i}
                            type="button"
                            className={`mh-date-btn ${isActive ? "active" : ""}`}
                            onClick={() => {
                                setSelectedDate(i);
                                // Update the selectedSchedule date while preserving time
                                if (selectedSchedule?.onScheduleSelect) {
                                    selectedSchedule.onScheduleSelect({
                                        date: d.toISOString(),
                                        time: selectedTimeValue,
                                    });
                                }
                            }}
                        >
                            {d.toLocaleDateString("en-US", {
                                weekday: "short",
                            })}
                            <span className="mh-date-num">{d.getDate()}</span>
                        </button>
                    );
                })}
            </div>

            {/* Selected Time Display - shows above the button */}
            {selectedDisplay && (
                <div className="mh-selected-time">
                    <span className="mh-selected-time-icon">
                        <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <rect x="3" y="4" width="18" height="18" rx="2" />
                            <line x1="16" y1="2" x2="16" y2="6" />
                            <line x1="8" y1="2" x2="8" y2="6" />
                            <line x1="3" y1="10" x2="21" y2="10" />
                        </svg>
                    </span>
                    <span className="mh-selected-time-text">
                        {selectedDisplay}
                    </span>
                </div>
            )}

            <button
                className="mh-btn mh-btn-primary mh-btn-block"
                onClick={handleSelectModeAndTime}
                disabled={!selectedTimeValue}
            >
                Select Mode & Time
            </button>
            <button
                className="mh-btn mh-btn-ghost mh-btn-block"
                style={{ marginTop: 8 }}
                onClick={onRequestCallback}
            >
                <PhoneIcon /> Request a Callback Instead
            </button>

            <div className="mh-sidebar-footnote">
                <LockIcon /> Secure &amp; Confidential · RA 10173 Compliant
            </div>
        </div>
    );
}
