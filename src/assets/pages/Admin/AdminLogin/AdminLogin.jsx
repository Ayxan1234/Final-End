'use client'
import React from 'react'
import "./adminLogin.css"
import { useDispatch, useSelector } from "react-redux";
import { useFormik } from "formik";
import * as Yup from "yup";
import { loginSuccess, loginFailure } from "../../../GlobalRedux/Features/Admin/AdminSlice";
import { useNavigate } from "react-router-dom";

const AdminLogin = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { error } = useSelector((state) => state.admin);

  const formik = useFormik({
    initialValues: {
      username: "",
      password: "",
    },
    validationSchema: Yup.object({
      username: Yup.string().required("Username tələb olunur"),
      password: Yup.string().min(4, "Minimum 4 simvol").required("Şifrə tələb olunur"),
    }),
    onSubmit: (values) => {
      if (values.username === "Nicat123" && values.password === "12345") {
        dispatch(loginSuccess("fake-jwt-token"));
        localStorage.setItem("Admin", `${formik.values.username}`);
        navigate("/adminhome");
      } else {
        dispatch(loginFailure("İstifadəçi adı və ya şifrə yanlışdır"));
      }
    },
  });

  return (
    <div className="admin-login-container">
      <form className="admin-login-box" onSubmit={formik.handleSubmit}>
        <h2>Admin Panel Girişi</h2>

        <input
          type="text"
          name="username"
          placeholder="Admin adı"
          value={formik.values.username}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        {formik.touched.username && formik.errors.username && (
          <p className="error">{formik.errors.username}</p>
        )}

        <input
          type="password"
          name="password"
          placeholder="Şifrə"
          value={formik.values.password}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        {formik.touched.password && formik.errors.password && (
          <p className="error">{formik.errors.password}</p>
        )}

        {error && <p className="error">{error}</p>}

        <button type="submit">Daxil ol</button>
      </form>
    </div>
  );
};

export default AdminLogin;
