import React, { useState, useEffect, use } from 'react'
import Header from '../../components/admin/Header'
import Table from '../../components/admin/Table'
import { approveFaculty, getFacultyForApproval, resetFacultyApproval } from '../../store/admin/getFacultyForApproval';
import { useDispatch, useSelector } from 'react-redux';
import { showErrorToast, showSuccessToast } from '../../utils/toastSounds';

const columns = [
  { title: "Faculty ID", key: "facultyId" },
  { title: "Faculty Name", key: "facultyName" },
  { title: "Faculty Email", key: "facultyEmail" },
  { title: "Department", key: "department" },
  // { title: "Status", key: "status" },
  { title: "Actions" }
];

function Faculty() {
  const [isOpen, setIsOpen] = useState(false);
  const [facultyId, setFacultyId] = useState("");
  const dispatch = useDispatch()
  const {
    getStatus,
    facultysData,
    getLoading,
    getError,
    approveStatus,
    approveLoading,
    approveError, } = useSelector((state) => state.facultyForApproval)

  useEffect(() => {
    dispatch(getFacultyForApproval())
  }, [])

  useEffect(() => { console.log(facultysData) }, [facultysData])



  const handleApprove = (facultyId) => {
    dispatch(approveFaculty({ facultyId }))
  }

  useEffect(() => {
    if (approveStatus) {
      showSuccessToast("Faculty approved successfully");
      dispatch(getFacultyForApproval())
      setIsOpen(false);
      dispatch(resetFacultyApproval())
    }
  }, [approveStatus])
  console.log(facultysData)

  return (
    <>
      <Header
        text1={"Faculty"}
        text2={"Manage faculty members"}
        btnText={"Add Faculty"}
        btnOnlick={""}
        btn={false}
      />
      <div className="table-card">
        <div className="table-wrapper">
          {getLoading ?
            <>
              <div className='table-loading'>Loading...............</div>
            </> :
            <table className="mod-table">
              <thead>
                <tr>
                  {columns?.map((column) => (
                    <th key={column.title}>{column.title}</th>
                  ))}
                </tr>

              </thead>

              <tbody>

                {facultysData?.map((data, index) => {
                  return (
                    <tr key={index}>
                      <td >
                        <span>{data.facultyId}</span>
                      </td>
                      <td >
                        <span>{data.facultyName}</span>
                      </td>
                      <td >
                        <span>{data.facultyEmail}</span>
                      </td>
                      <td >
                        <span>{data.department}</span>
                      </td>
                      <td>
                        <button
                          className="admin-approve-btn"
                          onClick={() => { setIsOpen(data.avatar); setFacultyId(data.facultyId); }}
                        >
                          Approve
                        </button>
                      </td>

                    </tr>
                  );
                })}

              </tbody>
            </table>
          }
          {facultysData?.length === 0 && !getLoading && (
            <div className='table-no-data'>No faculty members pending for approval.</div>
          )}
          {isOpen && (
            <div className="modal-overlay">

              <div className="modal">
                <div className='avatar'>
                  <img loading="lazy" src={isOpen} alt="avatar" />
                </div>
                <p>
                  Approve the faculty member <strong>{facultyId}</strong>?
                </p>

                <div className="modal-actions">
                  <button className="yes-btn"
                    onClick={() => handleApprove(facultyId)}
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

export default Faculty