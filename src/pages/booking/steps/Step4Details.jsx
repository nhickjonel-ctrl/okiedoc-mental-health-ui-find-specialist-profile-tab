import React, { useState } from "react";

/* ---------- Validation ---------- */
const FIELD_RULES = {
    fullName: {
        required: true,
        minLength: 2,
        maxLength: 100,
        pattern: /^[a-zA-Z .'-]+$/,
        patternMessage:
            "Only letters, spaces, hyphens, apostrophes, and periods allowed.",
    },
    email: {
        required: true,
        pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        patternMessage: "Enter a valid email address (e.g. name@domain.com)",
    },
    phone: {
        required: true,
        pattern: /^\+63\s9\d{2}\s\d{3}\s\d{4}$/,
        patternMessage:
            "Enter a valid Philippine mobile number (e.g. +63 912 345 6789)",
    },
    dob: {
        required: true,
        custom: (value) => {
            const date = new Date(value);
            if (Number.isNaN(date.getTime())) return "Enter a valid date.";
            const today = new Date();
            if (date > today) return "Date of birth cannot be in the future.";
            const age = today.getFullYear() - date.getFullYear();
            if (age > 120) return "Enter a valid date of birth.";
            return null;
        },
    },
    sex: { required: true },
    emergencyName: {
        required: false,
        minLength: 2,
        maxLength: 100,
        pattern: /^[a-zA-Z .'-]+$/,
        patternMessage:
            "Only letters, spaces, hyphens, apostrophes, and periods allowed.",
    },
    emergencyPhone: {
        required: false,
        pattern: /^\+63\s9\d{2}\s\d{3}\s\d{4}$/,
        patternMessage:
            "Enter a valid Philippine mobile number (e.g. +63 912 345 6789)",
    },
};

function validateField(field, value) {
    const rules = FIELD_RULES[field];
    if (!rules) return null;

    const trimmed = (value || "").trim();

    if (rules.required && !trimmed) {
        return `${fieldLabel(field)} is required.`;
    }

    // Skip further checks for optional empty fields
    if (!trimmed && !rules.required) return null;

    if (rules.minLength && trimmed.length < rules.minLength) {
        return `${fieldLabel(field)} must be at least ${rules.minLength} characters.`;
    }
    if (rules.maxLength && trimmed.length > rules.maxLength) {
        return `${fieldLabel(field)} must be under ${rules.maxLength} characters.`;
    }
    if (rules.pattern && !rules.pattern.test(trimmed)) {
        return rules.patternMessage || `Enter a valid ${fieldLabel(field)}.`;
    }
    if (rules.custom) {
        const customError = rules.custom(trimmed);
        if (customError) return customError;
    }
    return null;
}

function fieldLabel(field) {
    const labels = {
        fullName: "Full name",
        email: "Email",
        phone: "Phone number",
        dob: "Date of birth",
        sex: "Sex",
        emergencyName: "Emergency contact name",
        emergencyPhone: "Emergency contact phone",
    };
    return labels[field] || field;
}

function validate(details) {
    const errors = {};
    Object.keys(FIELD_RULES).forEach((field) => {
        const error = validateField(field, details[field]);
        if (error) errors[field] = error;
    });
    return errors;
}

export default function Step4Details({ booking, updateBooking, onNext }) {
    const details = booking.details || {};
    const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState(false);

    const setField = (field) => (e) => {
        const value = e.target.value;
        updateBooking({ details: { ...details, [field]: value } });
        if (touched) {
            setErrors((prev) => ({
                ...prev,
                [field]: validateField(field, value),
            }));
        }
    };

    const handleContinue = () => {
        const found = validate(details);
        setErrors(found);
        setTouched(true);
        if (Object.keys(found).length === 0) onNext();
    };

    const fieldClass = (field) =>
        `mh-form-field${touched && errors[field] ? " error" : ""}`;

    return (
        <div className="mh-step-card">
            <p className="mh-step-title">Your Details</p>
            <p className="mh-step-sub">
                This information will be shared with your specialist before the
                consultation.
            </p>

            <div className={fieldClass("fullName")}>
                <label>Full Name </label>
                <input
                    value={details.fullName || ""}
                    onChange={setField("fullName")}
                    placeholder="As it appears on a valid ID"
                />
                {touched && errors.fullName && (
                    <p className="mh-error-text">{errors.fullName}</p>
                )}
            </div>

            <div className="mh-form-grid">
                <div className={fieldClass("email")}>
                    <label>Email </label>
                    <input
                        value={details.email || ""}
                        onChange={setField("email")}
                        placeholder="you@email.com"
                    />
                    {touched && errors.email && (
                        <p className="mh-error-text">{errors.email}</p>
                    )}
                </div>
                <div className={fieldClass("phone")}>
                    <label>Phone </label>
                    <input
                        value={details.phone || ""}
                        onChange={setField("phone")}
                        placeholder="+63 912 345 6789"
                    />
                    {touched && errors.phone && (
                        <p className="mh-error-text">{errors.phone}</p>
                    )}
                </div>
            </div>

            <div className="mh-form-grid">
                <div className={fieldClass("dob")}>
                    <label>Date of Birth </label>
                    <input
                        type="date"
                        value={details.dob || ""}
                        onChange={setField("dob")}
                    />
                    {touched && errors.dob && (
                        <p className="mh-error-text">{errors.dob}</p>
                    )}
                </div>
                <div className={fieldClass("sex")}>
                    <label>Sex </label>
                    <select
                        value={details.sex || ""}
                        onChange={setField("sex")}
                    >
                        <option value="">Select</option>
                        <option value="Female">Female</option>
                        <option value="Male">Male</option>
                        <option value="Prefer not to say">
                            Prefer not to say
                        </option>
                    </select>
                    {touched && errors.sex && (
                        <p className="mh-error-text">{errors.sex}</p>
                    )}
                </div>
            </div>

            <hr className="mh-divider" />
            <p
                className="mh-hint"
                style={{
                    marginBottom: 12,
                    fontWeight: 600,
                    color: "var(--mh-text)",
                }}
            >
                Emergency Contact (Optional)
            </p>
            <div className="mh-form-grid">
                <div className={fieldClass("emergencyName")}>
                    <label>Name</label>
                    <input
                        value={details.emergencyName || ""}
                        onChange={setField("emergencyName")}
                        placeholder="Contact name"
                    />
                    {touched && errors.emergencyName && (
                        <p className="mh-error-text">{errors.emergencyName}</p>
                    )}
                </div>
                <div className={fieldClass("emergencyPhone")}>
                    <label>Phone</label>
                    <input
                        value={details.emergencyPhone || ""}
                        onChange={setField("emergencyPhone")}
                        placeholder="+63 912 345 6789"
                    />
                    {touched && errors.emergencyPhone && (
                        <p className="mh-error-text">{errors.emergencyPhone}</p>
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