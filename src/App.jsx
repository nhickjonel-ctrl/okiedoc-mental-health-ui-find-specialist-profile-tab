import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./mental-health.css";

import SpecialistDirectory from "./pages/SpecialistDirectory";
import SpecialistProfile from "./pages/SpecialistProfile";
import BookingFlow from "./pages/booking/BookingFlow";
import BookingConfirmed from "./pages/booking/BookingConfirmed";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Placeholder component
function AppointmentsPlaceholder() {
    return (
        <div className="mh-container">
            <div className="mh-empty">
                <p>Your appointments will appear here.</p>
            </div>
        </div>
    );
}

export default function App() {
    const [showCallback, setShowCallback] = useState(false);

    return (
        <BrowserRouter>
            <div className="mh-app">
                <Navbar onRequestCallback={() => setShowCallback(true)} />

                <Routes>
                    <Route
                        path="/"
                        element={<Navigate to="/specialists" replace />}
                    />

                    <Route
                        path="/specialists"
                        element={<SpecialistDirectory />}
                    />

                    <Route
                        path="/specialists/:id"
                        element={<SpecialistProfile />}
                    />

                    <Route
                        path="/specialists/:id/book"
                        element={<BookingFlow />}
                    />

                    <Route
                        path="/specialists/:id/book/confirmed"
                        element={<BookingConfirmed />}
                    />

                    <Route
                        path="/appointments"
                        element={<AppointmentsPlaceholder />}
                    />
                </Routes>

                <Footer onRequestCallback={() => setShowCallback(true)} />

                {showCallback && (
                    <div className="callback-modal">
                        <h3>Callback Requested</h3>
                        <p>Your callback request has been received.</p>
                        <button onClick={() => setShowCallback(false)}>
                            Close
                        </button>
                    </div>
                )}
            </div>
        </BrowserRouter>
    );
}
