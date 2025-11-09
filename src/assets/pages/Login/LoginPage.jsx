'use client'
import { FaEnvelope, FaLock } from 'react-icons/fa'
import { AiOutlineEye, AiOutlineEyeInvisible } from 'react-icons/ai'
import './login.css'
import { useFormik } from 'formik'
import { FormLoginSchema } from '../../schema/FormLoginSchema'
import { useDispatch, useSelector } from 'react-redux'
import { loginUser, logout } from '../../GlobalRedux/Log in/FormLoginSlice'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { loading, error, user } = useSelector((state) => state.login)

  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
    },
    validationSchema: FormLoginSchema,
    onSubmit: (values) => {
      dispatch(loginUser(values)).then((res) => {
        if (res.meta.requestStatus === 'fulfilled') {
          window.location.href = "/"
        }
      })
    },
  })

  const handleLogout = () => {
    dispatch(logout()) // Redux və localStorage təmizlənir
    navigate('/login') // Yenidən login səhifəsinə qaytarır
  }

  return (
    <div className="lux-login-container">
      <div className="lux-login-card">
        {!user ? (
          <>
            <h2 className="lux-title">Sign In</h2>
            <p className="lux-subtitle">Welcome to your beauty space</p>

            <form className="lux-form" onSubmit={formik.handleSubmit}>
              <div className="lux-input">
                <FaEnvelope className="icon" />
                <input
                  type="email"
                  name="email"
                  placeholder="Email address"
                  value={formik.values.email}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
              </div>
              {formik.touched.email && formik.errors.email && (
                <p className="error-text">{formik.errors.email}</p>
              )}

              <div className="lux-input">
                <FaLock className="icon" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="Password"
                  value={formik.values.password}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                <span
                  className="eye"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
                </span>
              </div>
              {formik.touched.password && formik.errors.password && (
                <p className="error-text">{formik.errors.password}</p>
              )}

              <button type="submit" disabled={loading}>
                {loading ? 'Logging in...' : 'Login'}
              </button>

              {error && <p className="error-text">{error}</p>}

              <p className="lux-footer">
                Don't have an account? <a href="/register">Sign up</a>
              </p>
            </form>
          </>
        ) : (
          <>
            <h2 className="lux-title">Welcome, {user.name} 👋</h2>
            <p className="lux-subtitle">You are already logged in.</p>
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </>
        )}
      </div>
    </div>
  )
}

export default LoginPage
