import React from 'react'
import './MobileRequired.css'
import { FaCircleExclamation } from "react-icons/fa6";

function MobileRequired() {
    return (
        <div className="desktop-warning">

            <div className="warning-box">

                <div className="warning-icon">
                    <FaCircleExclamation size={42} />
                </div>

                <h2>Mobile Device Required</h2>

                <p>
                    QR scanning works only on mobile devices.
                    Please open this page on your phone to mark attendance.
                </p>

            </div>

        </div>
    )
}

export default MobileRequired