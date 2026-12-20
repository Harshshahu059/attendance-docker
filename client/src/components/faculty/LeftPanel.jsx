import React, { useState, useEffect } from 'react'
import { FiPlay, FiUsers } from 'react-icons/fi'
import { generateQr } from '../../store/faculty/generateQr';
import { useDispatch, useSelector } from 'react-redux';
import { getClass, getSubject } from '../../store/faculty/dropDownSlice';
import { Controller, set, useForm } from 'react-hook-form';
import Select from 'react-select'
import { showErrorToast } from '../../utils/toastSounds';

function LeftPanel({ activeSession }) {
    const { getClassData, getSubjectData } = useSelector(state => state.dropDown)
    const { register, handleSubmit, control, formState: { errors }, reset ,setValue} = useForm()
    

    const dispatch = useDispatch();
    const { scanData, generateQrData } = useSelector(state => state.generateQrAuth);

    useEffect(() => {
        dispatch(getClass())
    }, [])

    const customStyles = {
        control: (base, state) => ({
            ...base,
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



    const handleStart = (data) => {
        dispatch(generateQr({ classId: data.classId, subjectId: data.subjectId }));
    }

    const onError = (errors) => {
    showErrorToast(errors.classId?.message || errors.subjectId?.message || "Please fill all required fields");
    }

    
    return (
        <div className="control-panel">
            <div className="card vertical-card">
                <h3 className="card-title">
                    <FiPlay size={20} color="#dc2626" /> Start Attendance Session
                </h3>

            <form onSubmit={handleSubmit(handleStart,onError)}>
              <div className="form-group">
                    <label>Target Class</label>
                     <Controller
                            name="classId"
                            control={control}
                            rules={{ required: "Class required" }}
                            render={({ field }) => (
                                <Select
                                    {...field}
                                    options={getClassData?.map(c => ({  value: c._id ,label: c.className,}))}
                                    styles={customStyles}
                                    isDisabled={activeSession === "active"}
                                    placeholder="Select Class"
                                    onChange={(selected) => {
                                        field.onChange(selected ? selected.value : null) ;
                                         dispatch(getSubject(selected.value));
                                         setValue("subjectId", null);
                                        }}
                                    value={field.value ? getClassData?.find(option => option.value === field.value) : null}
                                />
                            )}
                        />
                </div>

                <div className="form-group">
                    <label>Subject</label>
                   <Controller
                            name="subjectId"
                            control={control}
                            rules={{ required: "Subject required" }}
                            render={({ field }) => (
                                <Select
                                    {...field}
                                    options={getSubjectData?.map(s => ({ value: s._id, label: s.subjectName }))}
                                    styles={customStyles}
                                    isDisabled={activeSession === "active"}
                                    placeholder="Select Subject"
                                    onChange={(selected) => field.onChange(selected ? selected.value : null)}
                                    value={field.value ? getSubjectData?.find(option => option.value === field.value) : null}
                                />
                            )}
                        />
                </div>



                <button
                    type="submit"
                    disabled={activeSession === "active"}
                    className="qr-primary-btn"
                >
                    {activeSession === "active"
                        ? "Session in Progress"
                        : "Generate Dynamic QR"}
                </button>
            </form>
            </div>

            {activeSession && (
                <div className="metrics-card">
                    <FiUsers className="metrics-bg-icon" size={80} />
                    <h3>Current Session Metrics</h3>

                    <div className="metrics-grid">
                        <div className="metric-box">
                            <span>Scanned</span>
                            <h2 className="highlight">{scanData?.length}</h2>
                        </div>
                        <div className="metric-box">
                            <span>Pending</span>
                            <h2>
                                {generateQrData?.data?.studentCount - scanData?.length}
                            </h2>
                        </div>
                    </div>

                    <div className="progress-section">
                        <div className="progress-label">
                            <span>Attendance Rate</span>
                            <span>
                                {Math.round(
                                    (scanData?.length / generateQrData?.data?.studentCount) * 100
                                )}
                                %
                            </span>
                        </div>
                        <div className="progress-bar">
                            <div
                                className="progress-fill"
                                style={{
                                    width: `${(scanData?.length / generateQrData?.data?.studentCount) * 100
                                        }%`
                                }}
                            />
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default LeftPanel