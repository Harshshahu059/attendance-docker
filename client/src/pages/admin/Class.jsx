import './style/addclass.css'
import Header from '../../components/admin/Header'
import "./style/adminTable.css"
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getClasses, addClass, resetClassApproval } from '../../store/admin/getAndAddClasses'
import { useForm } from 'react-hook-form'
import { MdEdit, MdDelete } from "react-icons/md";
import { deleteClass, editClasses, resetClassEditApproval } from '../../store/admin/editAndDelete'
import Delete from '../../components/admin/Delete'
import { showErrorToast, showSuccessToast } from '../../utils/toastSounds'

const columns = [
  // { title: "Class N", key: "studentId" },
  { title: "Student Name", key: "studentName" },
  { title: "Department", key: "department" },
  { title: "Strength", key: "Strength" },
  { title: "Year", key: "year" },
  // { title: "Actions" }
];

function Class() {
  const [open, setOpen] = useState(false)
  const [edit, setEdit] = useState(null)
  const [isDelete, setIsDelete] = useState(null)
  const dispatch = useDispatch()
  const { classes, addClassStatus, addClassLoading, getClassesLoading } = useSelector((state) => state.getAndAddClass)
  const {
    editClassStatus,
    editClassesLoading,
    deleteClassStatus,
    deleteClassLoading,
  } = useSelector((state) => state.editAndDelete)

  const { register, handleSubmit, formState: { errors }, reset } = useForm()

  useEffect(() => {
    dispatch(getClasses())
  }, [])

  useEffect(() => {
    if (addClassStatus) {
      setOpen(false)
    }
    if (editClassStatus) {
      setEdit(null)
    }
    if (deleteClassStatus) {
      setIsDelete(null)
    }
    return () => {
      reset({
        className: "",
        department: "",
        year: "",
        strength: ""
      })
      dispatch(resetClassEditApproval())
      dispatch(getClasses())
      dispatch(resetClassApproval())
    }
  }, [addClassStatus, editClassStatus, deleteClassStatus])



  const handleAddClass = (data) => {
    dispatch(addClass(data))
  }

  useEffect(() => {
    if (edit) {
      setOpen(false)
      reset({
        className: edit.className,
        department: edit.department,
        year: edit.year,
        strength: edit.strength
      })
    } else {
      reset({
        className: "",
        department: "",
        year: "",
        strength: ""
      })
    }
  }, [edit])

  const handelEdit = (data) => {
    dispatch(editClasses({ id: edit._id, data }))
  };
  const handleDelete = () => {
    dispatch(deleteClass(isDelete))
  }
  const OnError = () => {
    showErrorToast(Object.values(errors)[0].message)
  }
  return (
    <>
      <Header
        text1={"Classes"}
        text2={"Manage class information"}
        btnText={"Add Class"}
        btnOnlick={setOpen} />

      <div className="admin-table-container">
        <div className="admin-table-card">

          <div className="admin-table-wrapper">
            {getClassesLoading ?
              <div className='table-loading'>Loading.........</div>
              :
              <table className="admin-modern-table">
                <thead>
                  <tr>
                    {columns?.map((column) => (
                      <th key={column.title}>{column.title}</th>
                    ))}
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {classes?.map((data, index) => (
                    <tr key={index}>
                      <td >
                        <span>{data.className}</span>
                      </td>
                      <td >
                        <span>{data.department}</span>
                      </td>
                      <td >
                        <span>{data.strength}</span>
                      </td>
                      <td >
                        <span>{data.year}</span>
                      </td>

                      <td className="admin-action-buttons">
                        <button
                          className="admin-edit-btn"
                          onClick={() => {
                            setOpen(true);
                            setEdit(data);
                            handelEdit(data._id);
                          }}
                        >
                          <MdEdit size={18} />
                        </button>

                        <button
                          className="admin-delete-btn"
                          onClick={() => setIsDelete(data._id)}
                        >
                          <MdDelete size={18} />
                        </button>
                      </td>

                    </tr>
                  ))}
                </tbody>
              </table>}
            {classes?.length === 0 && !getClassesLoading && (
              <div className='table-no-data'>No classes found. Please add a class.</div>
            )}
          </div>

        </div>
      </div>


      {(open || edit) && (
        <div className="modal-overlay">
          <div className="modal-card">

            <div className="modal-header">
              <h2>{edit ? "Edit Class" : "Add Class"}</h2>

              <button
                className="close-btn"
                onClick={() => {
                  setOpen(false)
                  setEdit(null)
                }}
              >
                ×
              </button>
            </div>

            <form onSubmit={edit ? handleSubmit(handelEdit, OnError) : handleSubmit(handleAddClass, OnError)}>

              <div className="modal-body">

                {/* Class Name */}
                <div className="form-field">
                  <div className="outlined-input">
                    <input
                      type="text"
                      placeholder=" "
                      {...register("className", { required: "ClassName required" })}
                    />
                    <label>{edit ? "Edit Class Name" : "Class Name"}</label>
                  </div>
                </div>

                {/* Department */}
                <div className="form-field">
                  <div className="outlined-input">
                    <select
                      {...register("department", { required: "Department required" })}
                      defaultValue=""
                    >
                      <option value="" >
                        Department
                      </option>
                      <option value="CMC">CMC</option>
                    </select>
                  </div>
                </div>

                {/* Year */}
                <div className="form-field">
                  <div className="outlined-input">
                    <input
                      type="text"
                      placeholder=" "
                      {...register("year", { required: "Year required" })}
                    />
                    <label>Year</label>
                  </div>
                </div>

                {/* Strength */}
                <div className="form-field">
                  <div className="outlined-input">
                    <input
                      type="number"
                      placeholder=" "
                      {...register("strength", { required: "Student count required" })}
                    />
                    <label>Student Count</label>
                  </div>
                </div>

              </div>

              <div className="modal-footer">

                {
                  !addClassLoading && !editClassesLoading
                    ?
                    <>
                      <button
                        type="button"
                        className="secondary-btn"
                        onClick={() => {
                          setOpen(false)
                          setEdit(null)
                        }}
                      >
                        Cancel
                      </button>

                      <button className="primary-btn">
                        Save Class
                      </button>
                    </>
                    :
                    <button className="primary-btn">
                      Loading...
                    </button>
                }

              </div>

            </form>

          </div>
        </div>
      )}
      {
        isDelete &&
        <>
          <Delete
            onDelete={handleDelete}
            onClose={() => setIsDelete(null)}
            loading={deleteClassLoading} />
        </>
      }

    </>
  )
}

export default Class