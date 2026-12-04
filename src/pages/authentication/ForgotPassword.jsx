import React, { useState } from "react";
import { FiLoader } from "react-icons/fi";
import { NavLink, useNavigate } from "react-router";
import { logo } from "../../assets/export";
import { useFormik } from "formik";


import { FaArrowLeftLong } from "react-icons/fa6";
import { ForgotSchema } from "../../schema/authentication/authenticationSchema";
import { forgotValues } from "../../init/authentication/authentication";
import { ErrorToast, SuccessToast } from "../../components/global/Toaster";
import axios from "../../axios";
export default function ForgotPassword() {
  const navigate = useNavigate("");
  const [loading,setloading]=useState(false)
  const { values, handleBlur, handleChange, handleSubmit, errors, touched } =
    useFormik({
      initialValues: forgotValues,
      validationSchema: ForgotSchema,
      validateOnChange: true,
      validateOnBlur: true,
      onSubmit: async (values, action) => {
        try {
          setloading(true)
          // Send email for password reset
          const response = await axios.post(
            "/auth/sendPassOTP",
           
            {
              email: values.email,
              role:"admin"
            }
          );
          console.log(response, "response");
          if (response?.data?.success) {
            sessionStorage.setItem("email", values.email);
            SuccessToast(response?.data?.message);
            navigate("/auth/verifyOtp");
          }
          // Navigate to OTP verificatio
        } catch (error) {
          ErrorToast(
            error.response?.data?.message || "Failed to send reset email"
          );
        } finally {
          setloading(false)
        }
      }
    });

  return (
    <div className="flex w-full max-w-[420px] flex-col px-6 py-10">
      <img src={logo} alt="Deposits Back" className="h-10 w-auto self-start" />
      <div className="mt-8">
        <div className="mb-6">
          <h2 className="text-3xl font-semibold tracking-tight text-ink-900">Forgot Password</h2>
          <p className="mt-1.5 text-sm text-ink-500">Enter your email and we will send you a code.</p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex w-full flex-col items-start gap-4"
        >
          <div className="flex w-full flex-col items-start gap-1.5">
            <label
              htmlFor="email"
              className="text-sm font-medium text-ink-700"
            >
              Email 
            </label>
            <input
              type="text"
              id="email"
              name="email"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`field ${errors?.email && touched?.email ? "border-red-500 focus:border-red-500 focus:ring-red-500/10" : ""}`}
              placeholder="Email Address"
            />
            {errors.email && touched.email ? (
              <p className="text-xs font-medium text-red-600">{errors.email}</p>
            ) : null}
          </div>
          <div className="flex w-full">
            <button
            type="submit"
            className="btn-primary h-11 w-full"
          >
            {loading ? <FiLoader size={20} className="animate-spin" /> : <span>Continue</span>}
          </button>
          </div>
        </form>
        <p className="mt-6 text-center text-sm text-ink-500">
          Remembered it?{" "}
          <NavLink to="/auth/login" className="font-medium text-brand-600 hover:text-brand-800">
            Back to login
          </NavLink>
        </p>
      </div>
    </div>
  );
}
