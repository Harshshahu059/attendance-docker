import React, { useId } from 'react'

const FormInput = React.forwardRef(function Input({
  label,
  type = "text",
  ...props
}, ref) {
  const Id = useId()
  return (
    <div>
      <div className="register-outlined-input">
        <input
          type={type}
          ref={ref}
          placeholder=" "
          {...props}
          id={Id}
        />
         <label htmlFor={Id}>{label}</label>

      </div>
    </div>
  )
})

export default FormInput

// const FormInput = React.memo(
//   ({ label, type = "text", value, onChange, error }) => (
//     <div className="register-form-field">
//       <div className="register-outlined-input">
//         <input
//           type={type}
//           placeholder=" "
//           value={value}
//           onChange={onChange}
//         />
//         <label>{label}</label>
//       </div>
//       {error && <span className="register-error-text">{error}</span>}
//     </div>
//   )
// );