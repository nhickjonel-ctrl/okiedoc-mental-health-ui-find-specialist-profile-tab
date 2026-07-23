import { useNavigate } from "react-router-dom";
import {
    ChevronRight,
    AwardIcon,
    CheckIcon,
    GraduationCapIcon,
    UsersIcon,
} from "../icons/Icons";
import StarRating from "./StarRating";

export function AboutTab({ specialist }) {
    return (
        <div>
            <p className="mh-section-title">About</p>
            <p className="mh-body-text">
                {specialist.about || "No biography provided yet."}
            </p>

            {specialist.focusAreas?.length > 0 && (
                <>
                    <p className="mh-section-title">Areas of Focus</p>
                    <div className="mh-mode-row" style={{ marginBottom: 16 }}>
                        {specialist.focusAreas.map((f) => (
                            <span className="mh-tag" key={f}>
                                {f}
                            </span>
                        ))}
                    </div>
                </>
            )}

            {specialist.languages?.length > 0 && (
                <>
                    <p className="mh-section-title">Languages Spoken</p>
                    <div className="mh-mode-row" style={{ marginBottom: 16 }}>
                        {specialist.languages.map((l) => (
                            <span className="mh-tag-2" key={l}>
                                {l}
                            </span>
                        ))}
                    </div>
                </>
            )}

            {specialist.canPrescribe && (
                <div className="mh-note-box">
                    <CheckIcon /> This specialist can issue prescriptions
                    following a clinical assessment.
                </div>
            )}
        </div>
    );
}

export function ServicesTab({ specialist }) {
    const navigate = useNavigate();
    const services = specialist.services || [];

    if (services.length === 0) {
        return (
            <p className="mh-body-text">
                No services have been listed for this specialist yet.
            </p>
        );
    }

    return (
        <div>
            <p className="mh-body-text" style={{ marginBottom: 18 }}>
                Consultation fees are shown at checkout. Fees may vary by
                service type and duration.
            </p>
            {services.map((svc) => (
                <div className="mh-service-row" key={svc.id}>
                    <div>
                        <p className="mh-service-name">{svc.name}</p>
                        <p className="mh-service-note">
                            {svc.note || "Consultation Fee — shown at checkout"}
                        </p>
                    </div>
                    <button
                        className="mh-book-link"
                        onClick={() =>
                            navigate(`/specialists/${specialist.id}/book`, {
                                state: { serviceId: svc.id },
                            })
                        }
                    >
                        Book <ChevronRight />
                    </button>
                </div>
            ))}
        </div>
    );
}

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

const SLOTS = {
    Morning: ["9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM", "11:00 AM"],
    Afternoon: ["1:00 PM", "1:30 PM", "2:00 PM", "3:00 PM", "3:30 PM"],
    Evening: ["5:00 PM", "5:30 PM", "6:00 PM"],
};

export function AvailabilityTab({ selectedSchedule, onScheduleSelect }) {
    const dates = nextDays(5);
    const activeDateIndex = selectedSchedule?.date
        ? dates.findIndex(
              (d) =>
                  d.toDateString() ===
                  new Date(selectedSchedule.date).toDateString(),
          )
        : 0;
    const selectedTime = selectedSchedule?.time || null;

    const handleDateSelect = (date) => {
        onScheduleSelect({
            date: date.toISOString(),
            time: selectedTime,
        });
    };

    const handleTimeSelect = (time) => {
        onScheduleSelect({
            date: selectedSchedule.date || dates[0].toISOString(),
            time,
        });
    };

    return (
        <div>
            <p className="mh-body-text">
                Sample schedule shown for reference. Confirm your preferred slot
                in the booking flow.
            </p>
            <div className="mh-schedule-dates">
                {dates.map((d, i) => (
                    <button
                        key={i}
                        type="button"
                        className={`mh-schedule-date ${activeDateIndex === i ? "active" : ""}`}
                        onClick={() => handleDateSelect(d)}
                    >
                        {d.toLocaleDateString("en-US", { weekday: "short" })}
                        <span className="mh-date-num">{d.getDate()}</span>
                        {d.toLocaleDateString("en-US", { month: "short" })}
                    </button>
                ))}
            </div>
            {Object.entries(SLOTS).map(([label, slots]) => (
                <div key={label}>
                    <p className="mh-slot-group-label">{label}</p>
                    <div className="mh-slot-grid">
                        {slots.map((s) => (
                            <button
                                key={s}
                                type="button"
                                className={`mh-slot-btn ${selectedTime === s ? "active" : ""}`}
                                onClick={() => handleTimeSelect(s)}
                            >
                                {s}
                            </button>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}

export function ReviewsTab({ specialist }) {
    const reviews = specialist.reviews || [];
    return (
        <div>
            <div className="mh-review-note">
                Reviews are from verified OkieDoc+ patients. Patient names are
                abbreviated to protect privacy.
            </div>
            {reviews.length === 0 ? (
                <p className="mh-body-text">
                    No reviews yet for this specialist.
                </p>
            ) : (
                reviews.map((r) => (
                    <div className="mh-review-card" key={r.id}>
                        <div className="mh-review-head">
                            <div className="mh-review-avatar">{r.initials}</div>
                            <div>
                                <strong style={{ fontSize: 13.5 }}>
                                    {r.label}
                                </strong>
                                <StarRating reviews={[r]} showValue />
                            </div>
                        </div>
                        <p className="mh-review-text">&quot;{r.text}&quot;</p>
                    </div>
                ))
            )}
        </div>
    );
}

export function CredentialsTab({ specialist }) {
    const groups = [
        {
            title: "Education",
            items: specialist.education,
            Icon: GraduationCapIcon,
        },
        {
            title: "Training & Certifications",
            items: specialist.certifications,
            Icon: AwardIcon,
        },
        {
            title: "Affiliations",
            items: specialist.affiliations,
            Icon: UsersIcon,
        },
    ].filter((g) => g.items?.length);

    if (groups.length === 0) {
        return (
            <p className="mh-body-text">
                No credentials have been listed for this specialist yet.
            </p>
        );
    }

    return (
        <div>
            {groups.map(({ title, items, Icon }) => (
                <div className="mh-cred-group" key={title}>
                    <p className="mh-section-title">
                        <span
                            style={{
                                color: "var(--mh-primary)",
                                display: "flex",
                            }}
                        >
                            <Icon />
                        </span>
                        {title}
                    </p>
                    <ul className="mh-cred-list">
                        {items.map((item) => (
                            <li key={item}>
                                <span className="mh-cred-check">
                                    <CheckIcon />
                                </span>{" "}
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
    );
}
