import { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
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

const navItems = [
    { label: "Find a Specialist", path: "/find-specialist" },
    { label: "Programs", path: "/programs" },
    { label: "Assessment", path: "/assessment" },
    { label: "Resources", path: "/resources" },
    { label: "Emergency", path: "/emergency" },
];

export default function Navbar({ onRequestCallback }) {
    const location = useLocation();
    const navigate = useNavigate();
    const path = location.pathname;
    const isAuthMode = path === "/login" || path === "/create-account";

    const [mobileOpen, setMobileOpen] = useState(false);

    // Close the mobile menu whenever the route changes.
    useEffect(() => {
        setMobileOpen(false);
    }, [path]);

    // Lock body scroll while the mobile menu is open, and let Escape close it.
    useEffect(() => {
        if (!mobileOpen) return;

        document.body.style.overflow = "hidden";
        const onKeyDown = (e) => {
            if (e.key === "Escape") setMobileOpen(false);
        };
        window.addEventListener("keydown", onKeyDown);

        return () => {
            document.body.style.overflow = "";
            window.removeEventListener("keydown", onKeyDown);
        };
    }, [mobileOpen]);

    const handleAuthClick = () => {
        if (path === "/login") {
            navigate("/create-account");
            return;
        }

        if (path === "/create-account") {
            navigate("/login");
            return;
        }

        navigate("/login");
    };

    const authButtonLabel =
        path === "/login"
            ? "Create an Account"
            : path === "/create-account"
                ? "Already have an account?"
                : "Log In";

    const handleMobileCallback = () => {
        setMobileOpen(false);
        onRequestCallback && onRequestCallback();
    };

    return (
        <header className="site-header">
            <div className="header-inner container">
                <Link to="/" className="brand-link">
                    <span className="brand-mark" aria-hidden="true">
                        <BrainIcon />
                    </span>
                    <div className="brand-text">
                        <span className="brand-mark-text">OkieDoc+</span>
                        <span className="brand-subtitle">Mental Health</span>
                    </div>
                </Link>

                {!isAuthMode && (
                    <nav className="nav-menu" aria-label="Primary navigation">
                        {navItems.map((item) => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                className={({ isActive }) =>
                                    `nav-link${isActive ? " active-link" : ""}${item.label === "Emergency" ? " emergency-link" : ""}`
                                }
                            >
                                {item.label}
                            </NavLink>
                        ))}
                    </nav>
                )}

                <div className="header-actions">
                    {!isAuthMode && (
                        <button
                            type="button"
                            className="ghost-button callback-button"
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
                            >
                                <path
                                    d="M22 16.92v3a2 2 0 0 1-2.18 2 19.86 19.86 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.86 19.86 0 0 1 3.09 4.18 2 2 0 0 1 5 2h3a2 2 0 0 1 2 1.72c.12 1.01.38 2 .78 2.94a2 2 0 0 1-.45 2.11L9.91 10.09a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.11-.45c.94.4 1.93.66 2.94.78A2 2 0 0 1 22 16.92z"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                            <span>Request a Callback</span>
                        </button>
                    )}
                    <button
                        type="button"
                        className={
                            isAuthMode ? "auth-link-button" : "solid-button"
                        }
                        onClick={handleAuthClick}
                    >
                        {authButtonLabel}
                    </button>

                    {!isAuthMode && (
                        <button
                            type="button"
                            className={`menu-toggle${mobileOpen ? " open" : ""}`}
                            aria-label={mobileOpen ? "Close menu" : "Open menu"}
                            aria-expanded={mobileOpen}
                            aria-controls="mobile-nav-panel"
                            onClick={() => setMobileOpen((open) => !open)}
                        >
                            <span />
                            <span />
                            <span />
                        </button>
                    )}
                </div>
            </div>

            {!isAuthMode && (
                <>
                    <div
                        className={`mobile-menu-backdrop${mobileOpen ? " open" : ""}`}
                        onClick={() => setMobileOpen(false)}
                    />
                    <div
                        id="mobile-nav-panel"
                        className={`mobile-menu-panel${mobileOpen ? " open" : ""}`}
                        role="dialog"
                        aria-modal="true"
                        aria-label="Site menu"
                    >
                        <div className="mobile-menu-panel-inner">
                            <div className="mobile-menu-panel-header">
                                <Link
                                    to="/"
                                    className="brand-link"
                                    onClick={() => setMobileOpen(false)}
                                >
                                    <span
                                        className="brand-mark"
                                        aria-hidden="true"
                                    >
                                        <BrainIcon />
                                    </span>
                                    <div className="brand-text">
                                        <span className="brand-mark-text">
                                            OkieDoc+
                                        </span>
                                        <span className="brand-subtitle">
                                            Mental Health
                                        </span>
                                    </div>
                                </Link>
                                <button
                                    type="button"
                                    className="mobile-menu-close"
                                    aria-label="Close menu"
                                    onClick={() => setMobileOpen(false)}
                                >
                                    &times;
                                </button>
                            </div>

                            <nav
                                className="mobile-nav-menu"
                                aria-label="Mobile navigation"
                            >
                                {navItems.map((item) => (
                                    <NavLink
                                        key={item.path}
                                        to={item.path}
                                        className={({ isActive }) =>
                                            `nav-link${isActive ? " active-link" : ""}${item.label === "Emergency" ? " emergency-link" : ""}`
                                        }
                                    >
                                        {item.label}
                                    </NavLink>
                                ))}
                            </nav>

                            <div className="mobile-menu-actions">
                                <button
                                    type="button"
                                    className="ghost-button callback-button"
                                    onClick={handleMobileCallback}
                                >
                                    <svg
                                        width="16"
                                        height="16"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                        aria-hidden
                                    >
                                        <path
                                            d="M22 16.92v3a2 2 0 0 1-2.18 2 19.86 19.86 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.86 19.86 0 0 1 3.09 4.18 2 2 0 0 1 5 2h3a2 2 0 0 1 2 1.72c.12 1.01.38 2 .78 2.94a2 2 0 0 1-.45 2.11L9.91 10.09a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.11-.45c.94.4 1.93.66 2.94.78A2 2 0 0 1 22 16.92z"
                                            stroke="currentColor"
                                            strokeWidth="1.5"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                    <span>Request a Callback</span>
                                </button>
                                <button
                                    type="button"
                                    className="solid-button"
                                    onClick={() => {
                                        setMobileOpen(false);
                                        handleAuthClick();
                                    }}
                                >
                                    {authButtonLabel}
                                </button>
                            </div>
                        </div>
                    </div>
                </>
            )}
        </header>
    );
}