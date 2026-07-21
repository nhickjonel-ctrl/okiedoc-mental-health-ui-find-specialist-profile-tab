import React, { useState } from "react";

const REQUIRED_FIELDS = ["fullName", "email", "phone", "dob", "sex"];

function validate(details) {
    const errors = {};
    if (!details.fullName?.trim()) errors.fullName = "Full name is required.";
    if (!details.email?.trim()) errors.email = "Email is required.";
    else if (!/^\S+@\S+\.\S+$/.test(details.email))
        errors.email = "Enter a valid email address.";
    if (!details.phone?.trim()) errors.phone = "Phone number is required.";
    if (!details.dob?.trim()) errors.dob = "Date of birth is required.";
    if (!details.sex?.trim()) errors.sex = "Please select an option.";
    return errors;
}

export default function Step4Details({ booking, updateBooking, onNext }) {
    const details = booking.details || {};
    const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState(false);

    const setField = (field) => (e) =>
        updateBooking({ details: { ...details, [field]: e.target.value } });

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
                <label>Full Name *</label>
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
                    <label>Email *</label>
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
                    <label>Phone *</label>
                    <input
                        value={details.phone || ""}
                        onChange={setField("phone")}
                        placeholder="+63 9XX..."
                    />
                    {touched && errors.phone && (
                        <p className="mh-error-text">{errors.phone}</p>
                    )}
                </div>
            </div>

            <div className="mh-form-grid">
                <div className={fieldClass("dob")}>
                    <label>Date of Birth *</label>
                    <input
                        type="date"
                        value={details.dob || ""}
                        onChange={setField("dob")}
                        placeholder="mm/dd/yyyy"
                    />
                    {touched && errors.dob && (
                        <p className="mh-error-text">{errors.dob}</p>
                    )}
                </div>
                <div className={fieldClass("sex")}>
                    <label>Sex *</label>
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
                <div className="mh-form-field">
                    <label>Name</label>
                    <input
                        value={details.emergencyName || ""}
                        onChange={setField("emergencyName")}
                        placeholder="Contact name"
                    />
                </div>
                <div className="mh-form-field">
                    <label>Phone</label>
                    <input
                        value={details.emergencyPhone || ""}
                        onChange={setField("emergencyPhone")}
                        placeholder="+63 9XX..."
                    />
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
