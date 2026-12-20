import "./style/facultyDas.css"
import { LuUsers, LuUsersRound } from "react-icons/lu";
import DashboardCard from "../../components/admin/DashboardCard";
import Table from "../../components/admin/Table";
import { IoIosTrendingUp } from "react-icons/io";
import { CiCalendar } from "react-icons/ci";
import { FaAward } from "react-icons/fa6";
import Header1 from "../../components/admin/Header1";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getFacultyCards, getFacultyTable } from "../../store/faculty/facultyDashboardSlice";
import { SiGoogleclassroom } from "react-icons/si";
import { IoMdBook } from "react-icons/io";

function FacultyDashboard() {
  const dispatch = useDispatch()
  const { getFacultyTableLoading,
    getFacultyCardLoading,
    getFacultyCardData,
    getFacultyTableData } = useSelector((state) => state.facultyDashboard)
  
  const columnData=["Class Name", "Department", "Subject", "Time", "Year", "Strength"]

  useEffect(() => {
    dispatch(getFacultyCards())
    dispatch(getFacultyTable())
  }, [])
  return (
    <div className='faculty-dashboard'>
      <Header1 title={"Faculty Dashboard"} subtitle={'View reports and manage your classes and attendance.'} />

      <div className='faculty-das-card-grid'>




        <DashboardCard
          icon={<CiCalendar size={22} />}
          bg={"#9333ea"}
          title="Schedule" 
          value={getFacultyTableData?.length}
          />

        <DashboardCard
          icon={<FaAward size={22} />}
          bg={"#ea580c"}
          title="Achievements" />

        <DashboardCard
          icon={<SiGoogleclassroom size={22} />}
          bg={"#9333ea"}
          title="Assigned Classes"
          value={getFacultyCardData?.assignedClass} />

        <DashboardCard
          icon={<IoMdBook size={22} />}
          bg={"#ea580c"}
          title="Total Sujects"
          value={getFacultyCardData?.subjects} />
      </div>

      {/* <div className="section-card">
        <Table
          columnData={["Class Name", "Department", "Year", "Strength", "Subject", "Time"]}
          tableData={getFacultyTableData}
           />
      </div> */}
      <h2 className="table-title">Today’s Classes </h2>

      <div className="faculty-table-card">
      <div className="table-wrapper">
        <table className="mod-table">
          <thead>
            <tr>
              {columnData.map((col, index) => (
                <th key={index}>{col}</th>
              ))}
            </tr>
          </thead>

          <tbody>
            {getFacultyTableData?.map((row, index) => (
              <tr key={index}>
                <td>{row.classId.className}</td>
                <td>{row.classId.department}</td>
                <td>{row.subjectName}</td>
                <td>{row.time}</td>
                <td>{row.year}</td>
                <td>{row.classId.strength}</td>          
              </tr>
            ))}
            {
              getFacultyTableData?.length === 0 && (
                <tr>
                  <td colSpan={6} style={{ textAlign: "center", padding: "20px" }}>
                    No classes scheduled for today.
                  </td>
                </tr>
              )
            }
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {/* <div className="pagination">
        <button
          className="page-btn"
          onClick={() => goToPage(currentPage - 1)}
          disabled={currentPage === 1}
        >
          Prev
        </button>

        {[...Array(totalPages)].map((_, i) => (
          <button
            key={i}
            className={`page-btn ${currentPage === i + 1 ? "active" : ""}`}
            onClick={() => goToPage(i + 1)}
          >
            {i + 1}
          </button>
        ))}

        <button
          className="page-btn"
          onClick={() => goToPage(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div> */}
    </div>

    </div>
  )
}

export default FacultyDashboard