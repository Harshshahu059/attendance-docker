import React, { useState, useEffect, use } from "react";
import { FaUserPlus, FaGraduationCap } from "react-icons/fa";
import { FiBookOpen } from "react-icons/fi";
import FormInput from "../../components/auth/FormInput";
import "./RegistrationPage.css";
import { useDispatch, useSelector } from "react-redux";
import { studentReg, studentRegReset } from "../../store/student/studentRegistration";
import { facultyReg, facultyRegReset } from "../../store/faculty/facultyRegistration";
import { Form, useNavigate } from "react-router-dom";
import Select from 'react-select'
import { Controller, useForm } from 'react-hook-form'
import { showErrorToast } from "../../utils/toastSounds";
import { dropDown } from "../../store/faculty/dropDownSlice";


export default function RegistrationPage() {
  const [role, setRole] = useState("student");
  const [showPassword, setShowPassword] = useState(false);
  const [image, setImage] = useState(null)
  const dispatch = useDispatch();
  const { facultyRegStatus, facultyRegError, facultyRegLoading } = useSelector(state => state.facultyRegAuth);
  const { studentRegStatus, studentRegError, studentRegLoading } = useSelector(state => state.studentRegAuth);
  const { dropDownData } = useSelector(state => state.dropDown);
  const navigate = useNavigate();


  const { register, handleSubmit, control, formState: { errors } } = useForm()

  const options = [
    { value: 'strawberry', label: 'Strawberry' },
    { value: 'chocolate', label: 'Chocolate' },
    { value: 'vanilla', label: 'Vanila' },
    { value: 'choolate', label: 'Cocolate' },
    { value: 'straberry', label: 'trawberry' },
    { value: 'vanila', label: 'Vailla' }
  ]

  useEffect(() => {
    dispatch(dropDown())
  }, [])

  useEffect(() => {
    if (facultyRegStatus || studentRegStatus) {
      navigate("/")
    }
    return () => {
      dispatch(studentRegReset())
      dispatch(facultyRegReset())
    }
  }, [facultyRegStatus, studentRegStatus])

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) return;

    setImage(file);
  };

  const imagePreview = image
    ? URL.createObjectURL(image)
    : null;



  const registerStudent = (formData) => {
    if (!image) {
      showErrorToast("Please upload an image")
      return
    }
    const formDataObj = new FormData();
    formDataObj.append("studentName", formData.Name);
    formDataObj.append("studentEmail", formData.Email);
    formDataObj.append("studentId", formData.studentId);
    formDataObj.append("avatar", image);
    formDataObj.append("studentPassword", formData.Password);
    formDataObj.append("phoneNumber", formData.phoneNumber);
    formDataObj.append("department", formData.department.value);
    formDataObj.append("classId", formData.classId.value);
    dispatch(studentReg(formDataObj));
  };

  const registerFaculty = (formData) => {
    if (!image) {
      showErrorToast("Please upload an image")
      return
    }

    const formDataObj = new FormData();
    formDataObj.append("facultyName", formData.Name);
    formDataObj.append("facultyEmail", formData.Email);
    formDataObj.append("facultyPassword", formData.Password);
    formData.assignedClass?.forEach(value => {
      formDataObj.append("assignedClass[]", value);
    });
    formDataObj.append("department", formData.department.value);
    formDataObj.append("facultyId", formData.facultyId);
    formDataObj.append("avatar", image);
    formDataObj.append("phoneNumber", formData.phoneNumber);
    dispatch(facultyReg(formDataObj));
  };

  const onError = (errors) => {
    console.log(errors)
    showErrorToast(Object.values(errors)[0].message)
  }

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

  const passwordScore = (pw) => {
    let score = 0;
    if (pw.length >= 8) score++;
    if (/[A-Z]/.test(pw)) score++;
    if (/[0-9]/.test(pw)) score++;
    if (/[^A-Za-z0-9]/.test(pw)) score++;
    return score;
  };

  useEffect(() => {
    if (dropDownData) {
      console.log(dropDownData)
    }
  }, [dropDownData])

  return (
    <div className="register-auth-container">
      <div className="register-auth-card">

        <div className="register-auth-header">
          <div className="register-logo-box">
            <span>P</span>
          </div>
          <h2>Create Account</h2>
        </div>

        <div className={`register-role-selector register-${role}`}>
          <button
            type="button"
            className={`register-role-btn ${role === "student" ? "register-active" : ""}`}
            onClick={() => setRole("student")}
          >
            <FaGraduationCap size={18} />
            Student
          </button>

          <button
            type="button"
            className={`register-role-btn ${role === "faculty" ? "register-active" : ""}`}
            onClick={() => setRole("faculty")}
          >
            <FiBookOpen size={18} />
            Faculty
          </button>
        </div>

        <form
          className="register-form-grid-layout"
          onSubmit={role === "student" ? handleSubmit(registerStudent, onError) : handleSubmit(registerFaculty, onError)}>
          {/* Image Upload */}
          <div className="register-full-width register-image-wrapper">
            <div className="register-image-upload">
              <label className="register-image-label">
                {imagePreview ? (
                  <img src={imagePreview} alt="preview" />
                ) : (
                  <span>Upload Photo</span>
                )}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  hidden
                />
              </label>
            </div>
          </div>

          {/* */}
          <div className="register-form-column">
            {role === "faculty" && (
              <div className="register-form-column">

                <FormInput
                  label="Faculty ID"
                  type="text"
                  {...register("facultyId", {
                    required: "Faculty ID required",
                  })}
                />



              </div>
            )}
            {role === "student" && (
              <div className="register-form-column">

                <FormInput
                  label="Student ID"
                  type="number"
                  {...register("studentId", {
                    required: "Student ID required",
                  })}
                />

              </div>
            )}
            <FormInput
              label="Name"
              type="text"
              {...register("Name", {
                required: "Name required",
              })}
            />


            <FormInput
              label="Email"
              type="text"
              {...register("Email", {
                required: "Email required",
              })}
            />

            <div className="register-form-field">
              <div className="register-outlined-input">
                <FormInput
                  label="Password"
                  type={showPassword ? "text" : "password"}
                  {...register("Password", {
                    required: "Password required",
                  })}
                />
                <button
                  type="button"
                  className="register-eye-btn"
                  onClick={() => setShowPassword(s => !s)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

          </div>

          <div className="register-form-column">

            <Controller
              name="department"
              control={control}
              rules={{ required: "Department required" }}
              render={({ field }) => (
                <Select
                  {...field}
                  options={[{ value: 'CMC', label: 'CMC' }]}
                  styles={customStyles}
                  placeholder="Department"
                  onChange={(selected) => field.onChange(selected)}
                  value={field.value}
                />
              )}
            />
            {role === "faculty" && (
              <Controller
                name="assignedClass"
                control={control}
                rules={{ required: "Assigned Class required" }}
                render={({ field }) => (
                  <Select
                    {...field}
                    options={dropDownData?.classes.map(cls => ({ value: cls._id, label: cls.className })) || []}
                    isMulti
                    styles={customStyles}
                    placeholder="Assigned Class"
                    onChange={(selected) =>
                      field.onChange(selected.map(item => item.value))
                    }
                    value={dropDownData?.classes
                      .filter(cls => field.value?.includes(cls._id))
                      ?.map(sub => ({
                        value: sub._id,
                        label: sub.className
                      })) || []}
                  />
                )}
              />
            )}
            {role === "student" && (
              <Controller
                name="classId"
                control={control}
                rules={{ required: " Class required" }}
                render={({ field }) => (
                  <Select
                    {...field}
                    options={dropDownData?.classes.map(cls => ({ value: cls._id, label: cls.className })) || []}
                    styles={customStyles}
                    placeholder="Class"
                    onChange={(selected) => field.onChange(selected)}
                    value={field.value}
                  />
                )}
              />
            )}

            <FormInput
              label="Phone Number"
              type="text"
              {...register("phoneNumber", {
                required: "Phone Number required",
                minLength: { value: 10, message: "Phone number must be 10 digits" },
                maxLength: { value: 10, message: "Phone number must be 10 digits" },
                validate: value => /^\d+$/.test(value) || "Phone number must contain only digits"
              })}
            />


            <FormInput
              label="Confirm Password"
              type={showPassword ? "text" : "password"}
              {...register("Confirm Password", {
                required: "Confirm Password required",
              })}
            />
          </div>



          <button
            type="submit"
            className="register-submit-btn register-full-width"
            disabled={studentRegLoading || facultyRegLoading}
          >
            {studentRegLoading || facultyRegLoading ? "Creating Account..." : "Create Account"}
          </button>


        </form>


        <p className="register-footer-text">
          © 2026 presentra Attendance System
        </p>

      </div>
    </div>
  );
}