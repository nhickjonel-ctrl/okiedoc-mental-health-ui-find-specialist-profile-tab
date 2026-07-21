import { useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import BookingSummaryBar from "../../components/booking/BookingSummaryBar";
import StepProgress from "../../components/booking/StepProgress";
import { ArrowLeftIcon } from "../../components/icons/Icons";
import { specialistsData } from "../../data/specialistsData";

import Step1Service from "./steps/Step1Service";
import Step2Mode from "./steps/Step2Mode";
import Step3Schedule from "./steps/Step3Schedule";
import Step4Details from "./steps/Step4Details";
import Step5Intake from "./steps/Step5Intake";
import Step6Consent from "./steps/Step6Consent";
import Step7Payment from "./steps/Step7Payment";

function generateReference() {
    const num = Math.floor(100000 + Math.random() * 900000);
    return `BK-MH-${num}`;
}

export default function BookingFlow() {
    const { id } = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const specialist = (specialistsData || []).find((s) => s.id === id);

    const [step, setStep] = useState(1);
    const [booking, setBooking] = useState(() => ({
        serviceId: location.state?.serviceId || null,
        mode: location.state?.mode || null,
        date: location.state?.date || null,
        dateIndex: null,
        time: location.state?.time || null,
        details: {},
        intake: {},
        consent: { understand: false, dataConsent: false },
        paymentMethod: null,
    }));

    if (!specialist) {
        return (
            <div className="mh-container">
                <div className="mh-empty">
                    <p>We couldn't find that specialist to start a booking.</p>
                </div>
            </div>
        );
    }

    const updateBooking = (patch) => setBooking((b) => ({ ...b, ...patch }));
    const goNext = () => setStep((s) => Math.min(s + 1, 7));
    const goBack = () => (step === 1 ? navigate(-1) : setStep((s) => s - 1));

    const handleConfirmAndPay = () => {
        // Placeholder payment confirmation — swap for a real payment/booking API call.
        const reference = generateReference();
        navigate(`/specialists/${specialist.id}/book/confirmed`, {
            state: { specialist, booking, reference },
            replace: true,
        });
    };

    const stepProps = { specialist, booking, updateBooking, onNext: goNext };

    return (
        <div className="mh-container">
            <button className="mh-back-link" onClick={goBack}>
                <ArrowLeftIcon /> Back
            </button>

            <div className="mh-flow-wrap">
                <StepProgress step={step} />
                <BookingSummaryBar
                    specialist={specialist}
                    mode={booking.mode}
                    time={booking.time}
                />

                {step === 1 && <Step1Service {...stepProps} />}
                {step === 2 && <Step2Mode {...stepProps} />}
                {step === 3 && <Step3Schedule {...stepProps} />}
                {step === 4 && <Step4Details {...stepProps} />}
                {step === 5 && <Step5Intake {...stepProps} />}
                {step === 6 && <Step6Consent {...stepProps} />}
                {step === 7 && (
                    <Step7Payment
                        {...stepProps}
                        onConfirm={handleConfirmAndPay}
                    />
                )}
            </div>
        </div>
    );
}
