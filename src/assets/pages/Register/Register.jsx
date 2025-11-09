'use client'
import React, { useState } from 'react'
import './register.css'
import { FaUser, FaEnvelope, FaLock } from 'react-icons/fa'
import { AiOutlineEye, AiOutlineEyeInvisible } from 'react-icons/ai'
import { useFormik } from 'formik'
import { FormRegisterSchema } from '../../schema/RegisterSchema'
import { useDispatch } from 'react-redux'
import { postUser } from '../../GlobalRedux/Features/Register/registerSlice'

const Register = () => {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const dispatch = useDispatch()

  const {
    values,
    handleChange,
    handleBlur,
    handleSubmit,
    errors,
    touched,
    isValid,
    dirty,
    resetForm,
  } = useFormik({
    initialValues: {
      username: '',
      email: '',
      password: '',
      confirmpassword: '',
      money: '0',
    },
    validationSchema: FormRegisterSchema,
    onSubmit: (values, { resetForm }) => {
      dispatch(postUser(values)) 
      alert('Registration successful! 🎉')
      resetForm()
    },
  })

  return (
    <div className="register-container">
      <div className="register-card">
        <h2 className="register-title">Create Account</h2>
        <p className="register-subtitle">Join our beauty community 💖</p>

        <form className="register-form" onSubmit={handleSubmit}>
          <div className="input-box">
            <FaUser className="icon" />
            <input
              type="text"
              name="username"
              placeholder="Username"
              value={values.username}
              onChange={handleChange}
              onBlur={handleBlur}
            />
          </div>
          {touched.username && errors.username && (
            <p className="error-text">{errors.username}</p>
          )}

          <div className="input-box">
            <FaEnvelope className="icon" />
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
            />
          </div>
          {touched.email && errors.email && (
            <p className="error-text">{errors.email}</p>
          )}

          <div className="input-box">
            <FaLock className="icon" />
            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              placeholder="Password"
              value={values.password}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            <span
              className="eye"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
            </span>
          </div>
          {touched.password && errors.password && (
            <p className="error-text">{errors.password}</p>
          )}

          <div className="input-box">
            <FaLock className="icon" />
            <input
              type={showConfirmPassword ? 'text' : 'password'}
              name="confirmpassword"
              placeholder="Confirm Password"
              value={values.confirmpassword}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            <span
              className="eye"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              {showConfirmPassword ? (
                <AiOutlineEyeInvisible />
              ) : (
                <AiOutlineEye />
              )}
            </span>
          </div>
          {touched.confirmpassword && errors.confirmpassword && (
            <p className="error-text">{errors.confirmpassword}</p>
          )}

          <button
            type="submit"
            className="register-btn"
            disabled={!dirty || !isValid}
          >
            Sign Up
          </button>

          <p className="register-footer">
            Already have an account? <a href="/login">Login</a>
          </p>
        </form>
      </div>
    </div>
  )
}

export default Register
