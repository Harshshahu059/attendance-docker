import React, { useState, useEffect } from "react";
import { LuQrCode } from "react-icons/lu";
import {
    FiUsers,
    FiClock,
    FiPlay,
    FiCheckCircle,
    FiAlertCircle
} from "react-icons/fi";
import { QRCodeSVG } from "qrcode.react";
import { motion, AnimatePresence } from "framer-motion";
import "./style/generateQr.css";
import { useDispatch, useSelector } from "react-redux";
import { removeStudentFromScanData, resetGenerateQRState, } from "../../store/faculty/generateQr";
import { useSocketClient } from "../../socket/socket";
import Delete from "../../components/admin/Delete";
import FinalStudentList from "../../components/faculty/FinalStudentList";
import LeftPanel from "../../components/faculty/LeftPanel";
import RightPanel from "../../components/faculty/RightPanel";


function GenerateQr() {
    const [activeSession, setActiveSession] = useState(null);
    const dispatch = useDispatch();
    const [facultyId, setFacultyId] = useState(null);
    const [isDelete, setIsDelete] = useState(false);
    const { generateQrData } = useSelector((state) => state.generateQrAuth);


   const handleStartSession = () => {
        setActiveSession("active")
    };

    useSocketClient(facultyId);
 
    useEffect(() => {
        if (generateQrData) {
            console.log("Received QR Data:", generateQrData);
            setFacultyId(generateQrData?.data?.facultyId);
            handleStartSession();
        }
    }, [generateQrData]);

    const handleDelete = () => {
        dispatch(removeStudentFromScanData(isDelete));
        setIsDelete(null);
    }

    useEffect(() => {
        return () => {
            dispatch(resetGenerateQRState());
            setActiveSession(null);
            setFacultyId(null);
        }
    }, []);



    return (
        <div className="faculty-qr-dashboard">
            {activeSession !== "expired" &&
                <div className="dashboard-grid">
                    {/* Left Panel */}
                    <LeftPanel activeSession={activeSession} />

                    {/* Right Panel */}
                    <RightPanel activeSession={activeSession} setActiveSession={setActiveSession} />


                </div>
            }
            {activeSession === "expired" && (
                <FinalStudentList 
                setActiveSession={setActiveSession} 
                setIsDelete={setIsDelete}
                setFacultyId={setFacultyId}/>

            )}
            {
                isDelete &&
                <Delete
                    onDelete={handleDelete}
                    onClose={() => setIsDelete(null)}
                    loading={false}
                    h3Text="Delete Student"
                    text="Are you sure you want to remove this student from the attendance list?"
                />
            }
        </div>
    );
}

export default GenerateQr;