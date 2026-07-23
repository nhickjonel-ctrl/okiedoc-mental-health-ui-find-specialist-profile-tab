// SpecialistProfile.jsx
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import BookingSidebar from "../components/booking/BookingSidebar";
import RequestCallbackModal from "../components/booking/RequestCallbackModal";
import { ArrowLeftIcon, ShieldIcon, ClockIcon, PinIcon } from "../components/icons/Icons";
import {
    AboutTab,
    AvailabilityTab,
    CredentialsTab,
    ReviewsTab,
    ServicesTab,
} from "../components/specialists/ProfileTabs";
import StarRating from "../components/specialists/StarRating";
import { specialistsData } from "../data/specialistsData";
import { modeClass } from "../utils/modeClass";

const TABS = [
    { id: "about", label: "About", Component: AboutTab, needsSpecialist: true },
    {
        id: "services",
        label: "Services",
        Component: ServicesTab,
        needsSpecialist: true,
    },
    {
        id: "availability",
        label: "Availability",
        Component: AvailabilityTab,
        needsSpecialist: false,
    },
    {
        id: "reviews",
        label: "Reviews",
        Component: ReviewsTab,
        needsSpecialist: true,
    },
    {
        id: "credentials",
        label: "Credentials",
        Component: CredentialsTab,
        needsSpecialist: true,
    },
];

export default function SpecialistProfile() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState("about");
    const [showCallback, setShowCallback] = useState(false);
    const [selectedSchedule, setSelectedSchedule] = useState({
        date: null,
        time: null,
    });

    const specialist = (specialistsData || []).find((s) => s.id === id);

    if (!specialist) {
        return (
            <div className="mh-container">
                <button
                    className="mh-back-link"
                    onClick={() => navigate("/specialists")}
                >
                    <ArrowLeftIcon /> Back to Directory
                </button>
                <div className="mh-empty">
                    <p>
                        We couldn't find that specialist. They may no longer be
                        listed.
                    </p>
                </div>
            </div>
        );
    }

    const displayName = `${specialist.titlePrefix ? specialist.titlePrefix + " " : ""}${specialist.name}`;
    const ActiveTabComponent =
        TABS.find((t) => t.id === activeTab)?.Component || AboutTab;

    return (
        <div className="mh-container">
            <button
                className="mh-back-link"
                onClick={() => navigate("/specialists")}
            >
                <ArrowLeftIcon /> Back to Directory
            </button>

            <div className="mh-profile-layout">
                <div>
                    <div className="mh-card mh-profile-head">
                        <div className="mh-profile-head-left">
                            <img
                                className="mh-profile-avatar"
                                src={specialist.avatar}
                                alt={displayName}
                            />
                            <div>
                                <p className="mh-profile-name">{displayName}</p>
                                <p className="mh-profile-specialty">
                                    {specialist.specialty}
                                </p>

                                <div className="mh-rating-row">
                                    <StarRating
                                        reviews={specialist.reviews}
                                        showValue={true}
                                    />
                                    <span className="mh-verified-inline">
                                        Verified Specialist
                                    </span>
                                </div>

                                <div className="mh-profile-meta">
                                    <span className="mh-meta-item">
                                        <ClockIcon /> {specialist.yearsExperience} Years
                                    </span>
                                    <span className="mh-meta-item">
                                        <PinIcon /> {specialist.location}
                                    </span>
                                </div>

                                <span className="mh-verified">
                                    <ShieldIcon /> Credential Verified
                                </span>

                                <div className="mh-mode-row">
                                    {(specialist.modes || []).map((m) => (
                                        <span className={modeClass(m)} key={m}>
                                            {m}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                        <span className="mh-badge-available">
                            {specialist.availability}
                        </span>
                    </div>

                    <div className="mh-card">
                        <div className="mh-tabs">
                            {TABS.map((t) => (
                                <button
                                    key={t.id}
                                    className={`mh-tab ${activeTab === t.id ? "active" : ""}`}
                                    onClick={() => setActiveTab(t.id)}
                                >
                                    {t.label}
                                </button>
                            ))}
                        </div>
                        <div className="mh-tab-panel">
                            <ActiveTabComponent
                                specialist={specialist}
                                selectedSchedule={selectedSchedule}
                                onScheduleSelect={setSelectedSchedule}
                            />
                        </div>
                    </div>
                </div>

                <BookingSidebar
                    specialist={specialist}
                    selectedSchedule={selectedSchedule}
                    onRequestCallback={() => setShowCallback(true)}
                />
            </div>

            {showCallback && (
                <RequestCallbackModal
                    specialist={specialist}
                    onClose={() => setShowCallback(false)}
                />
            )}
        </div>
    );
}