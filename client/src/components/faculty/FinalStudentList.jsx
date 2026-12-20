import React, { useEffect } from 'react'
import { FiAlertCircle } from 'react-icons/fi';
import { MdDelete } from 'react-icons/md';
import { useDispatch, useSelector } from 'react-redux';
import { resetGenerateQRState, resetScanData, saveAttendance } from '../../store/faculty/generateQr';

function FinalStudentList({setActiveSession,setIsDelete,setFacultyId}) {
    const dispatch = useDispatch();
    const { scanData ,generateQrData} = useSelector(state => state.generateQrAuth);
    const handleFinalSubmit = () => {
        const finalData = {
            subjectId: generateQrData?.data?.subjectId || "N/A",
            classId: generateQrData?.data?.classId || "N/A",
            studentsId: scanData.map((p) => p._id)

        };
        dispatch(saveAttendance(finalData));
        dispatch(resetScanData());
        setActiveSession(null);
        setFacultyId(null);
        dispatch(resetGenerateQRState());
    };
    useEffect(() => {
        console.log(generateQrData);
    }, [generateQrData])
    return (
        <div className="review-section">
            <div className="review-header">
                <h3>Review Attendance</h3>
                <span>{scanData?.length} Students</span>
            </div>

            <div className="table-wrapper">
                {scanData?.length === 0 ?
                    <div className="no-data">
                        <FiAlertCircle size={40} color="#f87171" />
                        <h3>No Attendance Data</h3>
                        <p>Either no students scanned the QR code or all entries were removed.</p>
                    </div>
                    :
                    <table className="attendance-table">
                        <thead>
                            <tr>
                                <th>Roll No</th>
                                <th>Student Name</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {scanData?.map((student, index) => (
                                <tr key={student.studentId + index}>
                                    <td>{student.studentId}</td>
                                    <td>{student.studentName}</td>
                                    <td>
                                        <button
                                            className="delete-btn"
                                            onClick={() => setIsDelete(student._id)}
                                        >
                                            <MdDelete size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                }

            </div>

            <button className="submit-btn-modern" onClick={handleFinalSubmit}>
                Submit Final Attendance
            </button>

        </div>
    )
}

export default FinalStudentList