import { QRCodeSVG } from 'qrcode.react'
import React, { useEffect, useState } from 'react'
import { FiCheckCircle, FiClock } from 'react-icons/fi'
import { IoClose } from 'react-icons/io5'
import { LuQrCode } from 'react-icons/lu'
import { MdZoomOutMap } from 'react-icons/md'
import { useSelector } from 'react-redux'

function RightPanel({ activeSession , setActiveSession }) {
    const { generateQrLoading, generateQrData } = useSelector(state => state.generateQrAuth)
    const [isQrFull, setIsQrFull] = useState(false);
    const [timeLeft, setTimeLeft] = useState(0);

    // Initialize timeLeft when session becomes active
    useEffect(() => {
        if (activeSession && activeSession === "active") {
            setTimeLeft(60); // Set initial duration to 60 seconds
        }
    }, [activeSession?.id, activeSession]);

    // Timer interval effect
    useEffect(() => {
        let timer;
        if (activeSession && activeSession === "active" && timeLeft > 0) {
            console.log("Starting timer with:", timeLeft);

            timer = setInterval(() => {
                setTimeLeft((prev) => {
                    if (prev <= 1) {
                        handleExpire();
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);
        }
        return () => clearInterval(timer);
    }, [activeSession, timeLeft]);

    const formatTime = (seconds) => {
        console.log("Formatting time:", seconds);
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, "0")}`;
    };

       const handleExpire = () => {
        if (activeSession) {
            setActiveSession( "expired" );
        }
    };

    const handleCloseSession = () => {
        if (activeSession) {
            setActiveSession( "expired" );
        }
    };

    return (
        <div className="qr-panel">
            {!activeSession || activeSession !== "active" ? (

                <div className="no-session">
                    <LuQrCode size={40} />
                    <h3>{generateQrLoading ? "Generating QR Code..." : "No Active Session"}</h3>
                    <p>
                        Select a subject and class to generate a secure, time-bound QR
                        code.
                    </p>
                </div>

            ) : (
                <div className="active-session">
                    <div className="timer">
                        <FiClock size={16} />
                        EXPIRES IN: {formatTime(timeLeft)}
                    </div>


                    <div className="gen-qr-box">
                        <QRCodeSVG
                            value={generateQrData ? generateQrData?.data?.qrSessionId : "Generating QR..."}
                            size={250}
                            level="H"
                        />


                        <MdZoomOutMap size={18} className="zoom-btn" onClick={() => setIsQrFull(true)} />

                    </div>
                    {isQrFull && (
                        <div className="qr-fullscreen">
                            <div className="qr-full-content">


                                <IoClose
                                    className="zoom-close-btn"
                                    onClick={() => setIsQrFull(false)}
                                    size={24} />


                                <QRCodeSVG
                                    value={generateQrData ? generateQrData?.data?.qrSessionId : "Generating QR..."}
                                    size={480}
                                    level="H"
                                />

                            </div>
                        </div>
                    )}

                    <h3>{activeSession.subject}</h3>
                    <p>Class: {activeSession.class}</p>

                    <div className="action-buttons">
                        <button onClick={handleCloseSession} className="dark-btn">
                            <FiCheckCircle size={18} />
                            <span>Finalize Session</span>
                        </button>
                    </div>

                </div>



            )}
        </div>
    )
}


export default RightPanel