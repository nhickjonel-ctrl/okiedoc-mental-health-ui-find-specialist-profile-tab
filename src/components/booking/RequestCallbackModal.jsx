import React, { useState } from "react";
import { PhoneIcon, XIcon, CheckCircleIcon } from "../icons/Icons";

function generateReference() {
    const num = Math.floor(100000 + Math.random() * 900000);
    return `CB-MH-${num}`;
}

export default function RequestCallbackModal({ specialist, onClose }) {
    const [submitted, setSubmitted] = useState(false);
    const [reference] = useState(generateReference);
    const [form, setForm] = useState({
        name: "",
        phone: "",
        preferredTime: "",
    });
    const [error, setError] = useState("");

    const handleChange = (field) => (e) =>
        setForm((f) => ({ ...f, [field]: e.target.value }));

    const handleSubmit = () => {
        if (!form.name.trim() || !form.phone.trim()) {
            setError("Name and phone number are required.");
            return;
        }
        setError("");
        // Placeholder submission — swap for an API call once the backend endpoint exists.
        setSubmitted(true);
    };

    return (
        <div
            className="mh-modal-overlay"
            role="dialog"
            aria-modal="true"
            onClick={onClose}
        >
            <div className="mh-modal" onClick={(e) => e.stopPropagation()}>
                {!submitted ? (
                    <>
                        <div className="mh-modal-head">
                            <div className="mh-modal-head-left">
                                <div className="mh-modal-icon">
                                    <PhoneIcon />
                                </div>
                                <div>
                                    <p className="mh-modal-title">
                                        Request a Callback
                                    </p>
                                    <p className="mh-modal-subtitle">
                                        We'll reach out at your preferred time
                                    </p>
                                </div>
                            </div>
                            <button
                                className="mh-modal-close"
                                onClick={onClose}
                                aria-label="Close"
                            >
                                <XIcon />
                            </button>
                        </div>

                        <div className="mh-form-field">
                            <label>Full Name *</label>
                            <input
                                value={form.name}
                                onChange={handleChange("name")}
                                placeholder="As it appears on a valid ID"
                            />
                        </div>
                        <div className="mh-form-field">
                            <label>Phone *</label>
                            <input
                                value={form.phone}
                                onChange={handleChange("phone")}
                                placeholder="+63 9XX..."
                            />
                        </div>
                        <div className="mh-form-field">
                            <label>Preferred Time (Optional)</label>
                            <input
                                value={form.preferredTime}
                                onChange={handleChange("preferredTime")}
                                placeholder="e.g. Weekday afternoons"
                            />
                        </div>
                        {error && <p className="mh-error-text">{error}</p>}

                        <button
                            className="mh-btn mh-btn-primary mh-btn-block"
                            onClick={handleSubmit}
                        >
                            Submit Request
                        </button>
                    </>
                ) : (
                    <div className="mh-modal-success">
                        <div
                            className="mh-confirm-icon"
                            style={{ margin: "0 auto 16px" }}
                        >
                            <CheckCircleIcon />
                        </div>
                        <p
                            className="mh-confirm-title"
                            style={{ fontSize: 18 }}
                        >
                            Request Submitted
                        </p>
                        <p className="mh-confirm-sub">
                            Our care team will reach out during your preferred
                            time.
                        </p>

                        <div className="mh-ref-box">
                            <p className="mh-ref-label">Reference Number</p>
                            <p className="mh-ref-num">{reference}</p>
                            <p
                                style={{
                                    fontSize: 12,
                                    color: "var(--mh-primary-dark)",
                                    margin: "6px 0 0",
                                }}
                            >
                                ● Submitted — Pending Review
                            </p>
                        </div>
                        <p
                            style={{
                                fontSize: 12,
                                color: "var(--mh-text-faint)",
                                marginBottom: 18,
                            }}
                        >
                            Response is typically within 1 business day.
                        </p>
                        <button
                            className="mh-btn mh-btn-primary mh-btn-block"
                            onClick={onClose}
                        >
                            Done
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
