import { scheduleSlots } from "../../../data/specialistsData";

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

export default function Step3Schedule({ booking, updateBooking, onNext }) {
    const dates = nextDays(7);
    const selectedDateIndex = booking.dateIndex ?? (booking.date
        ? dates.findIndex(
              (d) => d.toISOString().split("T")[0] === booking.date.split("T")[0],
          )
        : 1);
    const canContinue = !!booking.time;

    return (
        <div className="mh-step-card">
            <p className="mh-step-title">Choose a Schedule</p>
            <p className="mh-step-sub">
                Sample schedule shown. Exact availability is confirmed after
                booking.
            </p>

            <div className="mh-schedule-dates">
                {dates.map((d, i) => (
                    <div
                        key={i}
                        className={`mh-schedule-date ${selectedDateIndex === i ? "active" : ""}`}
                        onClick={() =>
                            updateBooking({
                                dateIndex: i,
                                date: d.toISOString(),
                            })
                        }
                    >
                        {d.toLocaleDateString("en-US", { weekday: "short" })}
                        <span className="mh-date-num">{d.getDate()}</span>
                        {d.toLocaleDateString("en-US", { month: "short" })}
                    </div>
                ))}
            </div>

            {Object.entries(scheduleSlots).map(([label, slots]) => (
                <div key={label}>
                    <p className="mh-slot-group-label">{label}</p>
                    <div className="mh-slot-grid">
                        {slots.map((s) => (
                            <button
                                key={s}
                                type="button"
                                className={`mh-slot-btn ${booking.time === s ? "active" : ""}`}
                                onClick={() => updateBooking({ time: s })}
                            >
                                {s}
                            </button>
                        ))}
                    </div>
                </div>
            ))}

            <button
                className="mh-btn mh-btn-primary mh-btn-block"
                style={{ marginTop: 22 }}
                disabled={!canContinue}
                onClick={onNext}
            >
                Continue →
            </button>
        </div>
    );
}
