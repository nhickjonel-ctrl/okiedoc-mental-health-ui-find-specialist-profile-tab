import { Link } from "react-router-dom";
import "./Navbar.css";

function BrainIcon({ size = 22 }) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
            <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" />
            <path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4" />
            <path d="M17.599 6.5a3 3 0 0 0 .399-1.375" />
            <path d="M6.003 5.125A3 3 0 0 0 6.401 6.5" />
            <path d="M3.477 10.896a4 4 0 0 1 .585-.396" />
            <path d="M19.938 10.5a4 4 0 0 1 .585.396" />
            <path d="M6 18a4 4 0 0 1-1.967-.516" />
            <path d="M19.967 17.484A4 4 0 0 1 18 18" />
        </svg>
    );
}

const footerColumns = [
    {
        title: "Find Care",
        links: [
            { label: "All Specialists", path: "/find-specialist" },
            { label: "Psychiatrists", path: "/find-specialist?type=psychiatrist" },
            { label: "Clinical Psychologists", path: "/find-specialist?type=psychologist" },
            { label: "Counselors & Therapists", path: "/find-specialist?type=counselor" },
            { label: "Child and Adolescent", path: "/find-specialist?type=child" },
        ],
    },
    {
        title: "Programs & Resources",
        links: [
            { label: "Wellness Programs", path: "/programs" },
            { label: "Mental Health Assessment", path: "/assessment" },
            { label: "Resource Library", path: "/resources" },
            { label: "Emergency Resources", path: "/emergency" },
            { label: "Callback Status", path: "/callback-status" },
        ],
    },
    {
        title: "Account & Legal",
        links: [
            { label: "Log In to OkieDoc+", path: "/login" },
            { label: "Create an Account", path: "/create-account" },
            { label: "Patient Dashboard", path: "/dashboard" },
            { label: "Privacy Policy", path: "/privacy-policy" },
            { label: "Data Privacy Request", path: "/data-privacy-request" },
            { label: "Terms of Service", path: "/terms-of-service" },
        ],
    },
];

export default function Footer({ onRequestCallback }) {
    const year = new Date().getFullYear();

    return (
        <footer className="site-footer">
            <div className="container">
                <div className="footer-top">
                    <div className="footer-brand-panel">
                        <div className="footer-brand-head">
                            <span className="footer-brand-mark" aria-hidden="true">
                                <BrainIcon />
                            </span>
                            <div className="brand-text">
                                <span className="footer-brand-mark-text footer-brand-title">
                                    OkieDoc+
                                </span>
                                <span className="footer-brand-subtitle">
                                    Mental Health
                                </span>
                            </div>
                        </div>

                        <p>
                            Access professional mental health care from the
                            comfort and privacy of your home. A subpage of
                            OkieDoc+ — your trusted telehealth platform.
                        </p>

                        <button
                            type="button"
                            className="footer-ghost-button"
                            onClick={() =>
                                onRequestCallback && onRequestCallback()
                            }
                        >
                            <svg
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                aria-hidden
                                style={{ marginRight: "0.5rem", verticalAlign: "-2px" }}
                            >
                                <path
                                    d="M22 16.92v3a2 2 0 0 1-2.18 2 19.86 19.86 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.86 19.86 0 0 1 3.09 4.18 2 2 0 0 1 5 2h3a2 2 0 0 1 2 1.72c.12 1.01.38 2 .78 2.94a2 2 0 0 1-.45 2.11L9.91 10.09a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.11-.45c.94.4 1.93.66 2.94.78A2 2 0 0 1 22 16.92z"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                            Request a Callback
                        </button>
                    </div>

                    <div className="footer-links-grid">
                        {footerColumns.map((column) => (
                            <div className="footer-link-group" key={column.title}>
                                <h3>{column.title}</h3>
                                <ul>
                                    {column.links.map((link) => (
                                        <li key={link.path}>
                                            <Link to={link.path} className="footer-link">
                                                {link.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {year} OkieDoc+. All rights reserved.</p>
                    <p className="footer-privacy-note">
                        <svg
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden
                            style={{ marginRight: "0.4rem", verticalAlign: "-2px" }}
                        >
                            <path
                                d="M12 2 4 5v6c0 5.25 3.4 9.74 8 11 4.6-1.26 8-5.75 8-11V5l-8-3Z"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                        Designed with patient privacy in mind &middot; Data
                        Privacy Act of 2012 (RA 10173)
                    </p>
                </div>
            </div>
        </footer>
    );
}