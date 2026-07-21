import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { SearchIcon, SlidersIcon } from "../components/icons/Icons";
import SpecialistCard from "../components/specialists/SpecialistCard";
import { specialistsData } from "../data/specialistsData";

const ALL_MODES = ["Video", "Voice", "Chat", "Face-to-Face"];

export default function SpecialistDirectory() {
    const navigate = useNavigate();
    const [query, setQuery] = useState("");
    const [showFilters, setShowFilters] = useState(false);
    const [modeFilter, setModeFilter] = useState(null);
    const [specialtyFilter, setSpecialtyFilter] = useState(null);

    const specialties = useMemo(() => {
        const set = new Set(
            (specialistsData || []).map((s) => s.specialty).filter(Boolean),
        );
        return Array.from(set);
    }, []);

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        return (specialistsData || []).filter((s) => {
            if (!s) return false;
            const matchesQuery =
                !q ||
                s.name?.toLowerCase().includes(q) ||
                s.specialty?.toLowerCase().includes(q);
            const matchesMode =
                !modeFilter || (s.modes || []).includes(modeFilter);
            const matchesSpecialty =
                !specialtyFilter || s.specialty === specialtyFilter;
            return matchesQuery && matchesMode && matchesSpecialty;
        });
    }, [query, modeFilter, specialtyFilter]);

    return (
        <div className="mh-container">
            <h2 style={{ margin: "0 0 4px", fontSize: 22, fontWeight: 700 }}>
                Find a Mental Health Specialist
            </h2>
            <p
                style={{
                    margin: "0 0 20px",
                    color: "var(--mh-text-muted)",
                    fontSize: 14,
                }}
            >
                Browse verified psychiatrists, psychologists, counselors, and
                therapists.
            </p>

            <div className="mh-topbar">
                <div className="mh-search">
                    <SearchIcon />
                    <input
                        placeholder="Search by name or specialty"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        aria-label="Search specialists"
                    />
                </div>
                <button
                    className="mh-filter-btn"
                    onClick={() => setShowFilters((v) => !v)}
                >
                    <SlidersIcon /> Filters
                </button>
            </div>

            {showFilters && (
                <div className="mh-filter-panel">
                    <button
                        className={`mh-chip ${!specialtyFilter ? "active" : ""}`}
                        onClick={() => setSpecialtyFilter(null)}
                    >
                        All Specialties
                    </button>
                    {specialties.map((sp) => (
                        <button
                            key={sp}
                            className={`mh-chip ${specialtyFilter === sp ? "active" : ""}`}
                            onClick={() => setSpecialtyFilter(sp)}
                        >
                            {sp}
                        </button>
                    ))}
                    <span
                        style={{
                            width: 1,
                            background: "var(--mh-border)",
                            margin: "0 4px",
                        }}
                    />
                    <button
                        className={`mh-chip ${!modeFilter ? "active" : ""}`}
                        onClick={() => setModeFilter(null)}
                    >
                        Any Mode
                    </button>
                    {ALL_MODES.map((m) => (
                        <button
                            key={m}
                            className={`mh-chip ${modeFilter === m ? "active" : ""}`}
                            onClick={() => setModeFilter(m)}
                        >
                            {m}
                        </button>
                    ))}
                </div>
            )}

            {filtered.length === 0 ? (
                <div className="mh-empty">
                    <p>
                        No specialists match your search. Try adjusting your
                        filters.
                    </p>
                </div>
            ) : (
                <div className="mh-grid">
                    {filtered.map((s) => (
                        <SpecialistCard
                            key={s.id}
                            specialist={s}
                            onSelect={(spec) =>
                                navigate(`/specialists/${spec.id}`)
                            }
                        />
                    ))}
                </div>
            )}
        </div>
    );
}
