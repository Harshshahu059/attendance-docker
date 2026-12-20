import { useEffect, useState } from 'react'
import "../admin/style/dashboard.css"
import DashboardCard from '../../components/admin/DashboardCard'
import { LuUsersRound } from "react-icons/lu";
import { IoIosTrendingUp } from "react-icons/io";
import { CiCalendar } from "react-icons/ci";
import { FaAward } from "react-icons/fa6";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from "recharts";
import Header1 from '../../components/admin/Header1';
import { useSelector, useDispatch } from 'react-redux';
import { getAdminCards, getAdminCharts } from '../../store/admin/adminDasboardSlice';
import { FaChalkboardTeacher } from "react-icons/fa";
import { SiGoogleclassroom } from "react-icons/si";
import { IoMdBook } from "react-icons/io";
import { PiStudent } from "react-icons/pi";


function Dashboard() {
  const {
    getAdminCardStatus,
    getAdminCardData,
    getAdminChartData,
    getAdminCardLoading,
    getAdminCardError} = useSelector((state) => state.adminDasboard);

  const dispatch = useDispatch()
  const [attendanceData, setAttendanceData] = useState([]);

  const data = [
    { name: "Present", value: 75 },
    { name: "Absent", value: 25 },
  ];

  const COLORS = ["#ef4444", "#e5e7eb"];

  useEffect(() => {
    dispatch(getAdminCards());
    dispatch(getAdminCharts())
  }, [])
  useEffect(() => {
  if(getAdminChartData&& !attendanceData.length){
    getAdminChartData?.data?.map((item, index) => {
   if(index < 6){
    console.log({ name: getAdminChartData?.labels[index], attendance: item })
     setAttendanceData(prev => [...prev, { name: getAdminChartData?.labels[index], attendance: item }])
    
   }
  })
  }
  }, [getAdminChartData])


  return (
    <div className='admin-das-dashboard'>

      <Header1 title={"Admin Dashboard"} subtitle={'View reports and manage your classes and attendance.'} />

      <div className='admin-das-card-grid'>
        <DashboardCard icon={<PiStudent size={22} />} bg={"#3b82f6"} title={"Total Student"} value={getAdminCardData?.totalStudents} />
        <DashboardCard icon={<FaChalkboardTeacher size={22} />} bg={"#16a34a"} title={"Total Facultys"} value={getAdminCardData?.totalFacultys} />
        <DashboardCard icon={<SiGoogleclassroom size={22} />} bg={"#9333ea"} title={"Total Classes"} value={getAdminCardData?.totalClasses} />
        <DashboardCard icon={<IoMdBook size={22} />} bg={"#ea580c"} title={"Total Subjects"} value={getAdminCardData?.totalSubjects} />
      </div>

      <div className='admin-das-chart-grid'>
        <div className="admin-das-chart-card">
          <h3 className="admin-das-chart-title">Weekly Attendance</h3>

          <div className="admin-das-chart-wrapper">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={attendanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip />
                <Bar dataKey="attendance" fill="#ef4444" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="admin-das-pie-card">
          <div className="admin-das-pie-header">
            <h3>Overview of Today’s Attendance</h3>
            <span className="admin-das-status">Live</span>
          </div>

          <div className="admin-das-chart-wrapper">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={[
                    { name: "Present", value: getAdminChartData?.data[5]},
                    { name: "Absent", value: (100-getAdminChartData?.data[5]) },
                  ]}
                  innerRadius={85}
                  outerRadius={115}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {data.map((entry, index) => (
                    <Cell key={index} fill={COLORS[index]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>

            <div className="admin-das-center-text">
              <h2>{getAdminChartData?.data[5]}%</h2>
              <p>Present</p>
            </div>
          </div>

          <div className="admin-das-legend">
            <div className="admin-das-legend-item">
              <span className="admin-das-present-dot"></span> Present
            </div>
            <div className="admin-das-legend-item">
              <span className="admin-das-absent-dot"></span> Absent
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard