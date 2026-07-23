import React from "react";
import { modeClass } from "../../utils/modeClass";

export function AboutTab({ specialist }) {
    return (
        <div>
            <p className="mh-section-title">About</p>
            <p className="mh-body-text">
                {specialist.about || "No biography provided yet."}
            </p>

            {specialist.modes?.length > 0 && (
                <>
                    <p className="mh-section-title">Consultation Modes</p>
                    <div className="mh-mode-row" style={{ marginBottom: 16 }}>
                        {specialist.modes.map((m) => (
                            <span className={modeClass(m)} key={m}>
                                {m}
                            </span>
                        ))}
                    </div>
                </>
            )}

            {specialist.focusAreas?.length > 0 && (
                <>
                    <p className="mh-section-title">Areas of Focus</p>
                    <div className="mh-mode-row" style={{ marginBottom: 16 }}>
                        {specialist.focusAreas.map((f) => (
                            <span className="mh-tag" key={f}>
                                {f}
                            </span>
                        ))}
                    </div>
                </>
            )}

            {specialist.languages?.length > 0 && (
                <>
                    <p className="mh-section-title">Languages Spoken</p>
                    <div className="mh-mode-row" style={{ marginBottom: 16 }}>
                        {specialist.languages.map((l) => (
                            <span className="mh-tag-2" key={l}>
                                {l}
                            </span>
                        ))}
                    </div>
                </>
            )}

            {specialist.canPrescribe && (
                <div className="mh-note-box">
                    <CheckIcon /> This specialist can issue prescriptions
                    following a clinical assessment.
                </div>
            )}
        </div>
    );
}