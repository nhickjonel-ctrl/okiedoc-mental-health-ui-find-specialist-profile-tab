import React from "react";
import { useNavigate, useLocation, Navigate } from "react-router-dom";
import { CheckCircleIcon } from "../../components/icons/Icons";

function formatDate(iso) {
    if (!iso) return "";
    const d = new Date(iso);
    return d.toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
    });
}

export default function BookingConfirmed() {
    const navigate = useNavigate();
    const location = useLocation();
    const { specialist, booking, reference } = location.state || {};

    if (!specialist || !booking || !reference) {
        // Guards against a direct visit to this route without an active booking.
        return <Navigate to="/specialists" replace />;
    }

    const displayName = `${specialist.titlePrefix ? specialist.titlePrefix + " " : ""}${specialist.name}`;
    const service = (specialist.services || []).find(
        (s) => s.id === booking.serviceId,
    );

    return (
        <div className="mh-container">
            <div className="mh-confirm-wrap">
                <div className="mh-confirm-icon">
                    <CheckCircleIcon />
                </div>
                <p className="mh-confirm-title">Booking Confirmed!</p>
                <p className="mh-confirm-sub">
                    Your consultation request has been submitted. The specialist
                    will confirm your appointment.
                </p>

                <div className="mh-card mh-summary-table">
                    <p className="mh-summary-table-label">Booking Summary</p>
                    <div className="mh-summary-table-row">
                        <span>Specialist</span>
                        <span>{displayName}</span>
                    </div>
                    <div className="mh-summary-table-row">
                        <span>Service</span>
                        <span>{service?.name || "—"}</span>
                    </div>
                    <div className="mh-summary-table-row">
                        <span>Mode</span>
                        <span>{booking.mode}</span>
                    </div>
                    <div className="mh-summary-table-row">
                        <span>Schedule</span>
                        <span>
                            {booking.time} — {formatDate(booking.date)}
                        </span>
                    </div>
                </div>

                <div className="mh-ref-box">
                    <p className="mh-ref-label">Reference Number</p>
                    <p className="mh-ref-num">{reference}</p>
                </div>

                <div className="mh-confirm-actions">
                    <button
                        className="mh-btn mh-btn-primary"
                        onClick={() => navigate("/appointments")}
                    >
                        View My Appointments
                    </button>
                    <button
                        className="mh-btn mh-btn-secondary"
                        onClick={() => navigate("/")}
                    >
                        Back to Home
                    </button>
                </div>
            </div>
        </div>
    );
}
