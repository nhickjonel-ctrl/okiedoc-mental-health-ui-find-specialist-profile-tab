import React, { useState } from "react";

/* ---------- Validation ---------- */
const FIELD_RULES = {
    reason: {
        required: true,
        minLength: 5,
        maxLength: 500,
    },
    concerns: {
        required: true,
        minLength: 5,
        maxLength: 500,
    },
    medications: {
        required: true,
        minLength: 2,
        maxLength: 300,
        acceptsNone: true,
        pattern: /^[a-zA-Z0-9\s,.\-/()]+$/,
        patternMessage: "Use letters, numbers, and common punctuation only.",
    },
    allergies: {
        required: true,
        minLength: 2,
        maxLength: 300,
        acceptsNone: true,
        pattern: /^[a-zA-Z0-9\s,.\-/()]+$/,
        patternMessage: "Use letters, numbers, and common punctuation only.",
    },
};

function fieldLabel(field) {
    const labels = {
        reason: "Reason for consultation",
        concerns: "Current concerns",
        history: "Medical or mental health history",
        medications: "Current medications",
        allergies: "Known allergies",
    };
    return labels[field] || field;
}

const NONE_VALUES = ["none", "n/a", "na", "no", "none."];

function validateField(field, value) {
    const rules = FIELD_RULES[field];
    if (!rules) return null;

    const trimmed = (value || "").trim();
    const normalized = trimmed.toLowerCase();

    if (rules.required && !trimmed) {
        return `${fieldLabel(field)} is required.`;
    }

    if (!trimmed && !rules.required) return null;

    // Accept "None"/"N/A" style answers without further length/pattern checks
    if (rules.acceptsNone && NONE_VALUES.includes(normalized)) {
        return null;
    }

    if (rules.minLength && trimmed.length < rules.minLength) {
        return `${fieldLabel(field)} must be at least ${rules.minLength} characters.`;
    }
    if (rules.maxLength && trimmed.length > rules.maxLength) {
        return `${fieldLabel(field)} must be under ${rules.maxLength} characters.`;
    }
    return null;
}

function validate(intake) {
    const errors = {};
    Object.keys(FIELD_RULES).forEach((field) => {
        const error = validateField(field, intake[field]);
        if (error) errors[field] = error;
    });
    return errors;
}

export default function Step5Intake({ booking, updateBooking, onNext }) {
    const intake = booking.intake || {};
    const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState(false);

    const setField = (field) => (e) => {
        const value = e.target.value;
        updateBooking({ intake: { ...intake, [field]: value } });
        if (touched) {
            setErrors((prev) => ({
                ...prev,
                [field]: validateField(field, value),
            }));
        }
    };

    const toggleNone = (field) => (e) => {
        const checked = e.target.checked;
        const value = checked ? "None" : "";
        updateBooking({ intake: { ...intake, [field]: value } });
        if (touched) {
            setErrors((prev) => ({
                ...prev,
                [field]: validateField(field, value),
            }));
        }
    };

    const handleContinue = () => {
        const found = validate(intake);
        setErrors(found);
        setTouched(true);
        if (Object.keys(found).length === 0) onNext();
    };

    const fieldClass = (field) =>
        `mh-form-field${touched && errors[field] ? " error" : ""}`;

    return (
        <div className="mh-step-card">
            <p className="mh-step-title">Pre-Consultation Intake</p>
            <p className="mh-step-sub">
                Help your specialist prepare for your session. All fields are
                required.
            </p>

            <div className={fieldClass("reason")}>
                <label>Reason for Consultation </label>
                <textarea
                    value={intake.reason || ""}
                    onChange={setField("reason")}
                    placeholder="What brings you in today?"
                />
                {touched && errors.reason && (
                    <p className="mh-error-text">{errors.reason}</p>
                )}
            </div>

            <div className={fieldClass("concerns")}>
                <label>Current Concerns </label>
                <textarea
                    value={intake.concerns || ""}
                    onChange={setField("concerns")}
                    placeholder="What are you experiencing?"
                />
                {touched && errors.concerns && (
                    <p className="mh-error-text">{errors.concerns}</p>
                )}
            </div>

            <div className={fieldClass("history")}>
                <label>Relevant Medical or Mental Health History </label>
                <textarea
                    value={intake.history || ""}
                    onChange={setField("history")}
                    placeholder="Previous diagnoses, hospitalizations, etc."
                />
                {touched && errors.history && (
                    <p className="mh-error-text">{errors.history}</p>
                )}
            </div>

            <div className="mh-form-grid">
                <div className={fieldClass("medications")}>
                    <label>Current Medications *</label>
                    <input
                        value={intake.medications || ""}
                        onChange={setField("medications")}
                        placeholder="e.g. Sertraline 50mg daily"
                        disabled={intake.medications === "None"}
                    />
                    <label className="mh-checkbox-inline">
                        <input
                            type="checkbox"
                            checked={intake.medications === "None"}
                            onChange={toggleNone("medications")}
                        />
                        <span>I'm not currently taking any medications</span>
                    </label>
                    {touched && errors.medications && (
                        <p className="mh-error-text">{errors.medications}</p>
                    )}
                </div>
                <div className={fieldClass("allergies")}>
                    <label>Known Allergies </label>
                    <input
                        value={intake.allergies || ""}
                        onChange={setField("allergies")}
                        placeholder="Or 'None'"
                        disabled={intake.allergies === "None"}
                    />
                    <label className="mh-checkbox-inline">
                        <input
                            type="checkbox"
                            checked={intake.allergies === "None"}
                            onChange={toggleNone("allergies")}
                        />
                        I have no known allergies
                    </label>
                    {touched && errors.allergies && (
                        <p className="mh-error-text">{errors.allergies}</p>
                    )}
                </div>
            </div>

            <button
                className="mh-btn mh-btn-primary mh-btn-block"
                style={{ marginTop: 8 }}
                onClick={handleContinue}
            >
                Continue →
            </button>
        </div>
    );
}
