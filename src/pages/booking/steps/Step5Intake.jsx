import React from "react";

export default function Step5Intake({ booking, updateBooking, onNext }) {
    const intake = booking.intake || {};
    const setField = (field) => (e) =>
        updateBooking({ intake: { ...intake, [field]: e.target.value } });

    return (
        <div className="mh-step-card">
            <p className="mh-step-title">Pre-Consultation Intake</p>
            <p className="mh-step-sub">
                Help your specialist prepare for your session. All fields are
                optional but recommended.
            </p>

            <div className="mh-form-field">
                <label>Reason for Consultation</label>
                <textarea
                    value={intake.reason || ""}
                    onChange={setField("reason")}
                    placeholder="What brings you in today?"
                />
            </div>

            <div className="mh-form-field">
                <label>Current Concerns</label>
                <textarea
                    value={intake.concerns || ""}
                    onChange={setField("concerns")}
                    placeholder="What are you experiencing?"
                />
            </div>

            <div className="mh-form-field">
                <label>Relevant Medical or Mental Health History</label>
                <textarea
                    value={intake.history || ""}
                    onChange={setField("history")}
                    placeholder="Previous diagnoses, hospitalizations, etc."
                />
            </div>

            <div className="mh-form-grid">
                <div className="mh-form-field">
                    <label>Current Medications</label>
                    <input
                        value={intake.medications || ""}
                        onChange={setField("medications")}
                        placeholder="Or 'None'"
                    />
                </div>
                <div className="mh-form-field">
                    <label>Known Allergies</label>
                    <input
                        value={intake.allergies || ""}
                        onChange={setField("allergies")}
                        placeholder="Or 'None'"
                    />
                </div>
            </div>

            <button
                className="mh-btn mh-btn-primary mh-btn-block"
                style={{ marginTop: 8 }}
                onClick={onNext}
            >
                Continue →
            </button>
        </div>
    );
}
