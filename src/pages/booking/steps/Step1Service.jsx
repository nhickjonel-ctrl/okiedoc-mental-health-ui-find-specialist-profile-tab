import React from "react";

export default function Step1Service({
    specialist,
    booking,
    updateBooking,
    onNext,
}) {
    const services = specialist.services || [];
    const canContinue = !!booking.serviceId;

    return (
        <div className="mh-step-card">
            <p className="mh-step-title">Select a Service</p>
            <p className="mh-step-sub">
                Consultation fees are shown at checkout and may vary by service
                type and duration.
            </p>

            {services.length === 0 ? (
                <p className="mh-body-text">
                    This specialist hasn't listed any bookable services yet.
                </p>
            ) : (
                services.map((svc) => {
                    const selected = booking.serviceId === svc.id;
                    return (
                        <div
                            key={svc.id}
                            className={`mh-radio-option ${selected ? "selected" : ""}`}
                            onClick={() => updateBooking({ serviceId: svc.id })}
                        >
                            <span className="mh-radio-dot">
                                {selected && (
                                    <span className="mh-radio-dot-fill" />
                                )}
                            </span>
                            <div>
                                <p className="mh-option-title">{svc.name}</p>
                                <p className="mh-option-note">{svc.note}</p>
                            </div>
                        </div>
                    );
                })
            )}

            <button
                className="mh-btn mh-btn-primary mh-btn-block"
                style={{ marginTop: 8 }}
                disabled={!canContinue}
                onClick={onNext}
            >
                Continue →
            </button>
        </div>
    );
}
