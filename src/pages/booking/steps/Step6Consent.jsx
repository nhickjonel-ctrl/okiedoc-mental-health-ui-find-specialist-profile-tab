import React from "react";
import { CheckIcon } from "../../../components/icons/Icons";

export default function Step6Consent({ booking, updateBooking, onNext }) {
    const consent = booking.consent || {
        understand: false,
        dataConsent: false,
    };
    const canContinue = consent.understand && consent.dataConsent;

    const toggle = (field) => () =>
        updateBooking({ consent: { ...consent, [field]: !consent[field] } });

    return (
        <div className="mh-step-card">
            <p className="mh-step-title">Informed Consent</p>
            <p className="mh-step-sub">
                Please read and acknowledge the following before proceeding.
            </p>

            <div className="mh-consent-box">
                <p>
                    <b>Nature of Service:</b> This is a telehealth consultation,
                    not an emergency medical service. In case of a medical
                    emergency, call 911 or go to your nearest emergency room.
                </p>
                <p>
                    <b>Data Privacy:</b> Your health information is collected
                    and processed in accordance with the Data Privacy Act of
                    2012 (Republic Act No. 10173). Information will not be
                    shared without your informed consent.
                </p>
                <p style={{ marginBottom: 0 }}>
                    <b>Limitations:</b> Not all conditions can be fully assessed
                    or managed through an online consultation. Your specialist
                    may refer you to in-person care where necessary.
                </p>
            </div>

            <div
                className={`mh-check-option ${consent.understand ? "selected" : ""}`}
                onClick={toggle("understand")}
            >
                <span className="mh-checkbox">
                    {consent.understand && <CheckIcon />}
                </span>
                <p
                    className="mh-option-note"
                    style={{ color: "var(--mh-text)" }}
                >
                    I understand the nature and limitations of telehealth
                    consultations and consent to receive services through the
                    OkieDoc+ platform.
                </p>
            </div>

            <div
                className={`mh-check-option ${consent.dataConsent ? "selected" : ""}`}
                onClick={toggle("dataConsent")}
            >
                <span className="mh-checkbox">
                    {consent.dataConsent && <CheckIcon />}
                </span>
                <p
                    className="mh-option-note"
                    style={{ color: "var(--mh-text)" }}
                >
                    I consent to the collection and processing of my health
                    information as described, in accordance with RA 10173 (Data
                    Privacy Act of 2012).
                </p>
            </div>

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
