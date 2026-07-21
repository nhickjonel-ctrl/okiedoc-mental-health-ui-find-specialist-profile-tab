import React from "react";
import { LockIcon } from "../../../components/icons/Icons";
import { paymentMethods } from "../../../data/specialistsData";

export default function Step7Payment({
    specialist,
    booking,
    updateBooking,
    onConfirm,
}) {
    const service = (specialist.services || []).find(
        (s) => s.id === booking.serviceId,
    );
    const canPay = !!booking.paymentMethod;

    return (
        <div className="mh-step-card">
            <p className="mh-step-title">Payment</p>
            <p className="mh-step-sub">
                Your booking will be confirmed after payment. Consultation fees
                vary by service and specialist.
            </p>

            <div className="mh-payment-summary">
                <div>
                    <p className="mh-service-name">
                        {service?.name || "Consultation"}
                    </p>
                    <p className="mh-service-note">
                        Fee confirmed after booking and specialist review
                    </p>
                </div>
                <strong
                    style={{ fontSize: 13.5, color: "var(--mh-primary-dark)" }}
                >
                    Consultation Fee
                </strong>
            </div>

            {paymentMethods.map((pm) => {
                const selected = booking.paymentMethod === pm.id;
                return (
                    <div
                        key={pm.id}
                        className={`mh-radio-option ${selected ? "selected" : ""}`}
                        onClick={() => updateBooking({ paymentMethod: pm.id })}
                    >
                        <span className="mh-radio-dot">
                            {selected && <span className="mh-radio-dot-fill" />}
                        </span>
                        <p className="mh-option-title">{pm.label}</p>
                    </div>
                );
            })}

            <div className="mh-payment-note">
                <LockIcon /> Payments are processed securely. OkieDoc+ does not
                store card details.
            </div>

            <button
                className="mh-btn mh-btn-primary mh-btn-block"
                disabled={!canPay}
                onClick={onConfirm}
            >
                Confirm &amp; Pay →
            </button>
        </div>
    );
}
