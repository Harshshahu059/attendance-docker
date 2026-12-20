import "./style/myAttendance.css"
import Header from '../../components/admin/Header'
import Table from '../../components/admin/Table'
import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { getAttedance } from "../../store/faculty/getAttendance"
import ExcelJS from "exceljs";
import { saveAs } from "file-saver";
import { getAllSubjects, getMyAttedance } from "../../store/student/getMyAttendance"

function MyAttendance() {
  const [dateFrom, setDateFrom] = useState("")
  const [dateTo, setDateTo] = useState("")
  const [filterSubject, setFilterSubject] = useState("all")
  const columnData = ["Subject Code", "Subject Name", "Total Days", "Present", "presence %"]
  const dispatch = useDispatch()
  const { getMyAttedanceData ,getMyAttedanceLoading ,getAllSubjectsData} = useSelector((state) => state.getMyAttedance)

  const subjects = [
    {
      id: 1,
      code: "ACC101",
      name: "Financial Accounting"
    },
    {
      id: 2,
      code: "ECO201",
      name: "Micro Economics"
    },
    {
      id: 3,
      code: "MGT301",
      name: "Business Management"
    },
  ];
  const getAttendanceData = () => {
    console.log("Applying filters with:", { dateFrom, dateTo, filterSubject })
    dispatch(getMyAttedance({ from: dateFrom, to: dateTo, subjectId: filterSubject }))
  }

  useEffect(() => {
    dispatch(getAllSubjects())
  }, [])


  return (
    <div>
      <Header
        text1={"Attendance Records"}
        text2={"View and export attendance data for your classes."}
        btn={false}
      />
      <div className="fac-attendance">
        <div className="fac-filter-card">
          <div className="fac-filter-grid">

            <div className="fac-form-group">
              <label>From</label>
              <input
                type="date"
                value={dateFrom}
                onChange={(e) => { setDateFrom(e.target.value); console.log("From date:", e.target.value) }}
              />
            </div>

            <div className="fac-form-group">
              <label>To</label>
              <input
                type="date"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
              />
            </div>

            <div className="fac-form-group">
              <label>Subject</label>
              <select
                value={filterSubject}
                onChange={(e) => setFilterSubject(e.target.value)}
              >
                <option value="">Select Subject</option>
                {getAllSubjectsData?.map((s) => (
                  <option key={s._id} value={s._id}>
                    {s.subjectCode} – {s.subjectName}
                  </option>
                ))}
              </select>
            </div>

            <div className="fac-form-group">
              <button onClick={getAttendanceData} disabled={getMyAttedanceLoading}>
                {getMyAttedanceLoading ? "Applying Filters..." : "Apply Filters"}
               </button>
            </div>

          </div>
        </div>
        <div className="faculty-table-card">
          <div className="table-wrapper">
            <table className="mod-table">
              <thead >
                <tr style={{padding: "16px 8px"}} >
                  {columnData.map((col, index) => (
                    <th  key={index}>{col}</th>
                  ))}
                </tr>
              </thead>

              <tbody >
                
                  <tr  className="get-attendace-tr">
                    <td>{getMyAttedanceData?.subjectCode}</td>
                    <td>{getMyAttedanceData?.subjectName}</td>
                    <td>{getMyAttedanceData?.totalClasses}</td>
                    <td>{getMyAttedanceData?.attendedClasses}</td>
                    <td>{getMyAttedanceData?.attendancePercentage}</td>
                  </tr>
              
                {
                  getMyAttedanceLoading && <tr>
                    <td colSpan={5} style={{ textAlign: "center", padding: "20px" }}>
                      Loading...
                    </td>
                  </tr>
                }
                {
                  !getMyAttedanceLoading && getMyAttedanceData?.student_data_table?.length === 0 &&
                   <tr>
                    <td colSpan={5} style={{ textAlign: "center", padding: "20px" }}>
                      No attendance data found for the selected filters.
                    </td>
                  </tr>              
                    }
                    {
                      !getMyAttedanceLoading && !getMyAttedanceData && <tr>
                      <td colSpan={5} style={{ textAlign: "center", padding: "20px" }}>
                        Please apply filters to view attendance data.
                      </td>
                    </tr>
                    }
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  )
}

export default MyAttendance