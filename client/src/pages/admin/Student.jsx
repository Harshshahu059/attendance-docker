import React, { useEffect, useState } from 'react'
import Header from '../../components/admin/Header'
import { useDispatch, useSelector } from 'react-redux'
import { approveStudent, getStudentForApproval, resetApproval } from '../../store/admin/getStudentForApproval'
import { showSuccessToast } from '../../utils/toastSounds'
import "./style/adminTable.css"



const columns = [
  { title: "Student ID", key: "studentId" },
  { title: "Student Name", key: "studentName" },
  { title: "Department", key: "department" },
  { title: "Class", key: "class" },
  // { title: "Status", key: "status" },
  { title: "Actions" }
];
function Student() {
  const [isOpen, setIsOpen] = useState(false);
  const [studentId, setStudentId] = useState("");
  const dispatch = useDispatch()
  const { getStatus, studentsData, getLoading, getError, approveStatus, approveLoading, approveError } = useSelector((state) => state.studentForApproval)
  useEffect(() => {
    dispatch(getStudentForApproval())
  }, [])

  const handleApprove = (studentId) => {
    dispatch(approveStudent({ studentId }))
  }

  useEffect(() => {
    if (approveStatus) {
      showSuccessToast("Student approved successfully");
      dispatch(getStudentForApproval())
      setIsOpen(false);
      dispatch(resetApproval())
    }
  }, [approveStatus])
  console.log(studentsData)

  return (
    <>
      <Header
        text1={"Students"}
        text2={"Manage enrolled students"}
        btnText={"Add Student"}
        btn={false}
        btnOnlick={""}
      />
      <div className="table-card">
        <div className="table-wrapper">
          {getLoading ?
            <>
              <div className='table-loading'>Loading...............</div>
            </> :
            <>
              <table className="mod-table">
                <thead>
                  <tr>
                    {columns?.map((column) => (
                      <th key={column.title}>{column.title}</th>
                    ))}
                  </tr>

                </thead>

                <tbody>

                  {studentsData?.data?.map((data, index) => {

                    return (
                      <tr key={index}>
                        <td >
                          <span>{data.studentId}</span>
                        </td>
                        <td >
                          <span>{data.studentName}</span>
                        </td>
                        <td >
                          <span>{data.department}</span>
                        </td>
                        <td >
                          <span>{data.classId.className}</span>
                        </td>
                        <td>
                          <button
                            className="admin-approve-btn"
                            onClick={() => { setIsOpen(data.avatar); setStudentId(data.studentId); }}
                          >
                            Approve
                          </button>
                        </td>

                      </tr>
                    );
                  })}

                </tbody>
              </table>
            </>}
            {studentsData?.data?.length === 0 && !getLoading && (
              <div className='table-no-data'>No students pending for approval.</div>
            )}
          {isOpen && (
            <div className="modal-overlay">
              <div className="modal">
                <div className='avatar'>
                  <img loading="lazy" src={isOpen} alt="avatar" />
                </div>
                <p>
                  Approve the student <strong>{studentId}</strong>?
                </p>

                <div className="modal-actions">
                  <button className="yes-btn"
                    onClick={() => handleApprove(studentId)}
                  >
                    {approveLoading ? "Approving..." : "Yes"}
                  </button>
                  <button
                    className="cancel-btn"
                    onClick={() => setIsOpen(false)}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>

    </>
  )
}

export default Student