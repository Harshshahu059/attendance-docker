import "./style/attendance.css"
import Header from '../../components/admin/Header'
import Table from '../../components/admin/Table'
import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { getAttedance } from "../../store/faculty/getAttendance"
import ExcelJS from "exceljs";
import { saveAs } from "file-saver";
import { getAllSubject } from "../../store/faculty/dropDownSlice"

function Attendance() {
  const [dateFrom, setDateFrom] = useState("")
  const [dateTo, setDateTo] = useState("")
  const [filterSubject, setFilterSubject] = useState("all")
  const columnData = ["Student Id", "Student Name", "Total Days", "Present"]
  const dispatch = useDispatch()
  const { getAttedanceData ,getAttedanceLoading} = useSelector((state) => state.getAttedance)
  const { getAllSubjectData } = useSelector((state) => state.dropDown)


  const getAttendanceData = () => {
    dispatch(getAttedance({ from: dateFrom, to: dateTo, subjectId: filterSubject }))
  }

  useEffect(() => {
    dispatch(getAllSubject())
  }, [])

  const exportAttendance = async () => {
    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet("Attendance");

    // ---------------- TITLE ----------------
    sheet.mergeCells("A1:E1");
    const title = sheet.getCell("A1");
    title.value = "Attendance Record";
    title.font = { size: 20, bold: true };
    title.alignment = { horizontal: "center", vertical: "middle" };
    sheet.getRow(1).height = 35;

    // ---------------- META INFO ----------------
    const meta = [
      ["Date:", dateFrom==dateTo?dateFrom:`${dateFrom} - ${dateTo}`],
      ["Subject:", getAttedanceData?.subject_name || "N/A"],
      ["Class:", getAttedanceData?.class_name || "N/A"],
    ];

    meta.forEach((m, i) => {
      const row = sheet.getRow(3 + i);
      row.getCell(1).value = m[0];
      row.getCell(2).value = m[1];
      row.getCell(1).font = { bold: true };
    });

    // ---------------- SUMMARY TABLE ----------------
    const startRow = 7;

    const headers = ["Student ID", "Name", "Total Days", "Present"];
    const headerRow = sheet.getRow(startRow);

    headers.forEach((h, i) => {
      const cell = headerRow.getCell(i + 1);
      cell.value = h;
      cell.font = { bold: true, color: { argb: "FFFFFFFF" } };
      cell.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: "FF0F172A" },
      };
      cell.alignment = { horizontal: "center" };
      cell.border = {
        top: { style: "thin" },
        bottom: { style: "thin" },
        left: { style: "thin" },
        right: { style: "thin" },
      };
    });

    const students = getAttedanceData?.student_data_table?.map(s => ({
      id: s.rollNo,
      name: s.name,
      total: getAttedanceData?.total_attendance_days,
      present: s.present_count
    })) || [];

    students.forEach((s, i) => {
      const row = sheet.getRow(startRow + 1 + i);
      const values = [s.id, s.name, s.total, s.present];

      values.forEach((val, j) => {
        const cell = row.getCell(j + 1);
        cell.value = val;

        cell.fill = {
          type: "pattern",
          pattern: "solid",
          fgColor: {
            argb: i % 2 === 0 ? "FFF1F5F9" : "FFFFFFFF",
          },
        };

        cell.border = {
          top: { style: "thin" },
          bottom: { style: "thin" },
          left: { style: "thin" },
          right: { style: "thin" },
        };

        cell.alignment = { horizontal: "center" };
      });
    });

    // Column widths
    sheet.columns = [
      { width: 15 },
      { width: 25 },
      { width: 15 },
      { width: 15 },
    ];

    // ---------------- DAILY ATTENDANCE TABLE ----------------
    const dailyStart = startRow + students.length + 4;

    // Header
    const dailyHeader = sheet.getRow(dailyStart);
    dailyHeader.getCell(1).value = "Date";

    students.forEach((s, i) => {
      dailyHeader.getCell(2 + i).value = s.name;
    });

    dailyHeader.eachCell((cell) => {
      cell.font = { bold: true, color: { argb: "FFFFFFFF" } };
      cell.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: "FF1E293B" },
      };
      cell.alignment = { horizontal: "center" };
      cell.border = {
        top: { style: "thin" },
        bottom: { style: "thin" },
        left: { style: "thin" },
        right: { style: "thin" },
      };
    });

    // Convert data → map for fast lookup
    const attendanceMap = {};
    getAttedanceData?.student_data_date_wise?.forEach(entry => {
      attendanceMap[entry.date] = entry.student_names;
    });

    // Unique dates
    const allDates = Object.keys(attendanceMap);

    // Fill rows
    allDates.forEach((date, i) => {
      const row = sheet.getRow(dailyStart + 1 + i);
      row.getCell(1).value = date;

      students.forEach((s, j) => {
        const isPresent = attendanceMap[date]?.includes(s.name);
        const cell = row.getCell(2 + j);

        cell.value = isPresent ? "P" : "A";

        cell.fill = {
          type: "pattern",
          pattern: "solid",
          fgColor: {
            argb: isPresent ? "FFDCFCE7" : "FFFEE2E2",
          },
        };

        cell.alignment = { horizontal: "center" };
        cell.border = {
          top: { style: "thin" },
          bottom: { style: "thin" },
          left: { style: "thin" },
          right: { style: "thin" },
        };
      });
    });

    // ---------------- FREEZE ----------------
    sheet.views = [{ state: "frozen", ySplit: startRow }];

    // ---------------- DOWNLOAD ----------------
    const buffer = await workbook.xlsx.writeBuffer();
    saveAs(new Blob([buffer]), `${getAttedanceData?.subject_name}_Attendance.xlsx`);
  };

  return (
    <div>
      <Header
        text1={"Attendance Records"}
        text2={"View and export attendance data for your classes."}
        btnText={"Export "}
        btnOnlick={exportAttendance}
        btn={getAttedanceData?.student_data_table?.length||false}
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
                <option value="all">All Subjects</option>
                {getAllSubjectData?.map((s) => (
                  <option key={s._id} value={s._id}>
                    {s.subjectCode} – {s.subjectName}
                  </option>
                ))}
              </select>
            </div>

            <div className="fac-form-group">
              <button onClick={getAttendanceData} disabled={getAttedanceLoading}>
                {getAttedanceLoading ? "Applying Filters..." : "Apply Filters"}
               </button>
            </div>

          </div>
        </div>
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
                {getAttedanceData?.student_data_table?.map((row, index) => (
                  <tr key={index} className="get-attendace-tr">
                    <td>{row.rollNo}</td>
                    <td>{row.name}</td>
                    <td>{getAttedanceData?.total_attendance_days}</td>
                    <td>{row.present_count}</td>
                  </tr>
                ))}
                {
                  getAttedanceLoading && <tr>
                    <td colSpan={4} style={{ textAlign: "center", padding: "20px" }}>
                      Loading...
                    </td>
                  </tr>
                }
                {
                  !getAttedanceLoading && getAttedanceData?.student_data_table?.length === 0 &&
                   <tr>
                    <td colSpan={4} style={{ textAlign: "center", padding: "20px" }}>
                      No attendance data found for the selected filters.
                    </td>
                  </tr>              
                    }
                    {
                      !getAttedanceLoading && !getAttedanceData && <tr>
                      <td colSpan={4} style={{ textAlign: "center", padding: "20px" }}>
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

export default Attendance