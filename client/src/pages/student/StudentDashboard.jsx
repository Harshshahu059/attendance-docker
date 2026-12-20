import "./style/dashboardStu.css"
import DashboardCard from '../../components/admin/DashboardCard'

import { FaAward, FaRegUserCircle } from "react-icons/fa";
import { LuUsers, LuUsersRound } from "react-icons/lu";
import { IoIosTrendingUp } from "react-icons/io";
import { LuHistory } from "react-icons/lu";
import { CiCalendar } from "react-icons/ci";
import { GoClock } from "react-icons/go";
import Header1 from "../../components/admin/Header1";
import { useNavigate } from "react-router-dom";
import { use, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getNextLecture, getStudentDashboard } from "../../store/student/studentDashboard";

function StudentDashboard() {
    const navigation = useNavigate()
    const dispatch = useDispatch()
    const { studentDashboardData, studentDashboardLoading, getNextLectureData } = useSelector((state) => state.studentDashboard);

    useEffect(() => {
        dispatch(getStudentDashboard())
        dispatch(getNextLecture())
    }, [])

    return (
        <div className="dashboard">
            <Header1
                title={`Welcome, ${studentDashboardLoading ? "Loading..." : studentDashboardData?.studentData?.studentName}`}
                subtitle={`ID: ${studentDashboardLoading ? "Loading..." : studentDashboardData?.studentData?.studentId} • ${studentDashboardData?.studentData?.department}`} />

            {/* <header className="dashboard-header">
                <div className="header-left">
                    <div className="student-avatar">
                        <FaRegUserCircle size={30} />
                    </div>

                    <div className="student-info">
                        <h1>Welcome, {"Harsh shahu"}</h1>
                        <p>ID: {"059"} • Computer Science</p>
                    </div>
                </div>

                <div className="header-status">
                    <span className="status-badge">
                        <span className="status-dot"></span>
                        Online
                    </span>
                </div>
            </header> */}

            <div className='student-card'>
                <DashboardCard icon={<LuUsersRound size={22} />} bg={"#3b82f6"} title="Total Subjects" value={studentDashboardLoading ? "Loading..." : studentDashboardData?.cardData?.totalSubjects} />
                <DashboardCard icon={<IoIosTrendingUp size={22} />} bg={"#16a34a"} title="Total Class Attended" value={studentDashboardLoading ? "Loading..." : studentDashboardData?.cardData?.totalClassAttended} />
                <DashboardCard icon={<CiCalendar size={22} />} bg={"#9333ea"} title="Total Classes Held" value={studentDashboardLoading ? "Loading..." : studentDashboardData?.cardData?.totalClassHeld} />
                <DashboardCard icon={<FaAward size={22} />} bg={"#ea580c"} title="Attendance Percentage" value={studentDashboardLoading ? "Loading..." : studentDashboardData?.cardData?.attendancePercentage} />
            </div>

            {/* Schedule Banner */}

            {getNextLectureData &&
                <div className="stu-banner">
                    <div className="stu-banner-left">
                        <div className="stu-banner-icon">
                            <GoClock size={24} />
                        </div>

                        <div>
                            <p className="stu-banner-title">
                                Next Lecture In: {getNextLectureData?.minutesLeft || "N/A"} Minutes
                            </p>
                            <p className="stu-banner-sub">
                                {getNextLectureData?.subjectName || "Computer Networks"}{" "}
                                {getNextLectureData?.facultyName && `• By ${getNextLectureData.facultyName}`}
                            </p>
                        </div>
                    </div>

                    {/* <div className="stu-banner-action">
                        <button className="stu-banner-btn">
                            Remind Me
                        </button>
                    </div> */}
                </div>}

            {/* Attendance History */}
            <div className="stu-history">
                <div className="stu-history-header">
                    <h3 className="stu-history-title">
                        <LuHistory size={20} />
                        Recent Attendance
                    </h3>
                    <button
                        className="stu-view-btn"
                        onClick={() => navigation("/student/myattendance")}
                    >View All</button>
                </div>

                <div className="stu-history-grid">
                    {studentDashboardData?.recentAttendance?.map((record, index) => (
                        <div key={index} className="stu-history-card">
                            <div className="stu-card-top">
                                <div className="stu-card-icon">
                                    <CiCalendar size={20} />
                                </div>

                                <span
                                    className={
                                        record.status === "present"
                                            ? "stu-badge stu-present"
                                            : "stu-badge stu-absent"
                                    }
                                >
                                    {record.status || "present"}
                                </span>
                            </div>

                            <h4 className="stu-subject">{record.subjectName || "No Subject"}</h4>
                            <p className="stu-faculty">{record.facultyName || "No Faculty"}</p>

                            <div className="stu-card-footer">
                                <GoClock size={14} />
                                <span>{record.date || "No Date"} • {record.time || "No Time"}</span>
                            </div>
                        </div>
                    ))}
                    {!studentDashboardData?.recentAttendance?.length && (
                        <p className="no-records">No attendance records found.</p>
                    )}
                    {studentDashboardLoading && (
                        <p className="loading">Loading attendance records...</p>
                    )}
                </div>
            </div>



        </div>
    )
}

export default StudentDashboard