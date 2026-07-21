import React from "react";

export const STEP_NAMES = [
    "Service",
    "Mode",
    "Schedule",
    "Your Details",
    "Intake",
    "Consent",
    "Payment",
];

export default function StepProgress({ step }) {
    const total = STEP_NAMES.length;
    const pct = (step / total) * 100;

    return (
        <div>
            <div className="mh-step-header">
                <span className="mh-step-count">
                    Step {step} of {total}
                </span>
                <span className="mh-step-name">{STEP_NAMES[step - 1]}</span>
            </div>
            <div className="mh-progress-track">
                <div
                    className="mh-progress-fill"
                    style={{ width: `${pct}%` }}
                />
            </div>
        </div>
    );
}
