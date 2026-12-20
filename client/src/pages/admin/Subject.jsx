import './style/addclass.css'
import Header from '../../components/admin/Header'
import "./style/adminTable.css"
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getSubjects, addSubject, resetSubjectApproval } from '../../store/admin/getAndAddSubject'
import { Controller, useForm } from 'react-hook-form'
import { MdEdit, MdDelete } from "react-icons/md";
import { deleteSubject, editSubject, resetSubjectEditApproval } from '../../store/admin/editAndDeleteSubject'
import Delete from '../../components/admin/Delete'
import { showErrorToast, showSuccessToast } from '../../utils/toastSounds'
import Select from 'react-select'
import { time } from 'framer-motion'
import { getClassesAndFaculty } from '../../store/admin/subjectSlice'

const columns = [
  { title: "Subject Code", key: "subjectCode" },
  { title: "Subject Name", key: "studentName" },
  { title: "Class Name", key: "className" },
  { title: "faculty Name", key: "facultyId" }
];

const options = [
  { value: "Monday", label: "Monday" },
  { value: "Tuesday", label: "Tuesday" },
  { value: "Wednesday", label: "Wednesday" },
  { value: "Thursday", label: "Thursday" },
  { value: "Friday", label: "Friday" },
  { value: "Saturday", label: "Saturday" },
]

const yearOptions = [
  { value: "First year", label: "First year" },
  { value: "Second year", label: "Second year" },
  { value: "Third year", label: "Third year" },
  { value: "Fourth year", label: "Fourth year" }
]


function Subject() {
  const [open, setOpen] = useState(false)
  const [edit, setEdit] = useState(null)
  const [isDelete, setIsDelete] = useState(null)
  const dispatch = useDispatch()
  const { subjects, addSubjectStatus, addSubjectLoading, getSubjectLoading } = useSelector((state) => state.getAndAddSubject)
  const {
    editSubjectStatus,
    editSubjectLoading,
    editSubjectError,
    deleteSubjectStatus,
    deleteSubjectLoading,
    deleteSubjectError
  } = useSelector((state) => state.editAndDeleteSubject)

  const { allClassesAndFaculty } = useSelector((state) => state.getClassesAndFaculty)

  const { register, handleSubmit, control, formState: { errors }, reset } = useForm()

  const customStyles = {
    control: (base, state) => ({
      ...base,
      // height: "50px",
      minHeight: "50px",
      borderRadius: "14px",
      padding: "0 12px",
      fontSize: "14px",
      backgroundColor: state.isFocused ? "#ffffff" : "#f8fafc",
      borderColor: state.isFocused ? "var(--primary)" : "#e2e8f0",
      boxShadow: "none",
      transition: "0.2s ease",
      "&:hover": {
        borderColor: "var(--primary)",
      },
    }),
  };

  useEffect(() => {
    dispatch(getSubjects())
  }, [])

  useEffect(() => {
    dispatch(getClassesAndFaculty())
  }, [open, edit])

  useEffect(() => {
    if (addSubjectStatus) {
      setOpen(false)
    }
    if (editSubjectStatus) {
      setEdit(null)
    }
    if (deleteSubjectStatus) {
      setIsDelete(null)
    }
    return () => {
      reset({
        className: "",
        classId: "",
        year: "",
        subjectCode: "",
        facultyId: "",
      })
      dispatch(resetSubjectEditApproval())
      dispatch(getSubjects())
      dispatch(resetSubjectApproval())
    }
  }, [addSubjectStatus, editSubjectStatus, deleteSubjectStatus])


  const convertTo12Hour = (time24) => {
  const [hour, minute] = time24.split(":");
  let h = parseInt(hour);
  const ampm = h >= 12 ? "pm" : "am";

  h = h % 12;
  h = h ? h : 12; // 0 → 12

  return `${h}:${minute} ${ampm}`;
};

const convertTo24Hour = (time12) => {
  let [time, modifier] = time12?.trim().split(" ");

  let [hours, minutes] = time.split(":");
  hours = parseInt(hours);

  if (modifier?.toUpperCase() === "PM" && hours !== 12) {
    hours += 12;
  }

  if (modifier?.toUpperCase() === "AM" && hours === 12) {
    hours = 0;
  }

  return `${hours?.toString().padStart(2, "0")}:${minutes}`;
};



  const handleAddSubjects = (data) => {
    dispatch(addSubject({ ...data, time: convertTo12Hour(data.time) }))
  }

  useEffect(() => {


    if (edit) {
      console.log(edit,edit.time.split(" ")[0])
      setOpen(false)
      reset({
        subjectName: edit.subjectName,
        classId: edit.classId?._id,
        facultyId: edit.facultyId?._id,
        subjectCode: edit.subjectCode,
        year: edit.year,
        day: edit.day,
        time: convertTo24Hour(edit.time),
      })
    } else {
      reset({
        subjectName: "",
        classId: "",
        year: "",
        subjectCode: "",
        facultyId: "",
        time: "",
        day: "",
      })
    }
  }, [edit])

  const handelEdit = (data) => {
    console.log("......./////.......")
    dispatch(editSubject({ id: edit._id, data: { ...data, time: convertTo12Hour(data.time)}}))
  };
  const handleDelete = () => {
    dispatch(deleteSubject(isDelete))
  }
  const OnError = () => {
    showErrorToast(Object.values(errors)[0].message)
  }
  return (
    <>
      <Header
        text1={"Subjects"}
        text2={"Manage subjects information"}
        btnText={"Add Subjects"}
        btnOnlick={setOpen} />

      <div className="admin-table-container">
        <div className="admin-table-card">

          <div className="admin-table-wrapper">
            {getSubjectLoading ?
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
                  {subjects?.map((data, index) => (
                    <tr key={index}>                     
                      <td >
                        <span>{data.subjectCode}</span>
                      </td>
                      <td >
                        <span>{data.subjectName}</span>
                      </td>
                       <td >
                        <span>{data.classId?.className}</span>
                      </td>
                      <td >
                        <span>{data.facultyId?.facultyName}</span>
                      </td>


                      <td className="admin-action-buttons">
                        <button
                          className="admin-edit-btn"
                          onClick={() => {
                            setOpen(true);
                            setEdit(data);
                            // handelEdit(data._id);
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
            {
              subjects?.length === 0 && !getSubjectLoading && (
                <div className='table-no-data'>No subjects found. Please add a subject.</div>
              )
            }
          </div>

        </div>
      </div>



      {(open || edit) && (
        <div className="modal-overlay">
          <div className="modal-card">

            <div className="modal-header">
              <h2>{edit ? "Edit Subjects" : "Add Subjects"}</h2>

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

            <form onSubmit={edit ? handleSubmit(handelEdit, OnError) : handleSubmit(handleAddSubjects, OnError)}>

              <div className="modal-body">

                {/* Subjects Name */}
                <div className="form-field">
                  <div className="outlined-input">
                    <input
                      type="text"
                      placeholder=" "
                      {...register("subjectName", { required: "Subject Name required" })}
                    />
                    <label>{edit ? "Edit Subject Name" : "Subject Name"}</label>
                  </div>
                </div>

                {/* Stuject Code */}
                <div className="form-field">
                  <div className="outlined-input">
                    <input
                      type="text"
                      placeholder=" "
                      {...register("subjectCode", { required: "Subject Code required" })}
                    />
                    <label>Subject Code</label>
                  </div>
                </div>

                {/* Class ID */}
                <div className="form-field">
                  <Controller
                    name="classId"
                    control={control}
                    rules={{ required: "Class required" }}
                    render={({ field }) => (
                      <Select
                        {...field}
                        options={allClassesAndFaculty?.classes?.map(cls => ({ value: cls._id, label: cls.className })) || []}
                        styles={customStyles}
                        placeholder="Class Name"
                        onChange={(selected) => field.onChange(selected ? selected.value : null)}
                        value={allClassesAndFaculty?.classes
                          ?.filter(cls => field.value?.includes(cls._id))
                          ?.map(sub => ({
                            value: sub._id,
                            label: sub.className
                          })) || []}
                      // Select always display full option (label ,value)
                      />
                    )}
                  />
                  {/* <div className="outlined-input">
                    <input
                      type="text"
                      placeholder=" "
                      {...register("department", { required: "Department required" })}
                    />
                    <label>Department</label>
                  </div> */}
                </div>


                {/* facultyName */}
                <div className="form-field">
                  <Controller
                    name="facultyId"
                    control={control}
                    rules={{ required: "Faculty required" }}
                    render={({ field }) => (
                      <Select
                        {...field}
                        options={allClassesAndFaculty?.faculties?.map(cls => ({ value: cls._id, label: cls.facultyName })) || []}
                        styles={customStyles}
                        placeholder="Faculty Name"
                        onChange={(selected) => field.onChange(selected ? selected.value : null)}
                        value={allClassesAndFaculty?.faculties
                          ?.filter(cls => field.value?.includes(cls._id))
                          ?.map(sub => ({
                            value: sub._id,
                            label: sub.facultyName
                          })) || []}
                      // Select always display full option (label ,value)
                      />
                    )}
                  />
                  {/* <div className="outlined-input">
                    <input
                      type="text"
                      placeholder=""
                      {...register("facultyId", { required: "Faculty required" })}
                    />
                    <label>Faculty Name</label>
                  </div> */}
                </div>

                <div className="form-field">
                  <Controller
                    name="day"
                    control={control}
                    rules={{ required: "Day required" }}
                    render={({ field }) => (
                      <Select
                        {...field}
                        options={options}
                        styles={customStyles}
                        placeholder="Day"
                        onChange={(selected) => field.onChange(selected ? selected.value : null)}
                        value={field.value ? options.find(option => option.value === field.value) : null}
                      // Select always display full option (label ,value)
                      />
                    )}
                  />
                </div>
                <div className="form-field">
                  <div className="outlined-input">
                    <input
                      type="time"
                      placeholder=" "
                      {...register("time", { required: "Time required" })}
                    />
                    <label>Time</label>
                  </div>
                </div>

                {/* Year */}
                <div className="form-field">
                  <Controller
                    name="year"
                    control={control}
                    rules={{ required: "Year required" }}
                    render={({ field }) => (
                      <Select
                        {...field}
                        options={yearOptions}
                        styles={customStyles}
                        placeholder="Year"
                        onChange={(selected) => field.onChange(selected ? selected.value : null)}
                        value={field.value ? yearOptions.find(option => option.value == field.value) : null}
                      />
                    )}
                  />
                </div>






              </div>

              <div className="modal-footer">

                {
                  !addSubjectLoading && !editSubjectLoading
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
                        Save Subjects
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
            loading={deleteSubjectLoading} />
        </>
      }

    </>
  )
}

export default Subject