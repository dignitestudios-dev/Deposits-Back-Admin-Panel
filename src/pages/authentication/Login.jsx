import React, { useContext, useState } from "react";
import { useLogin } from "../../hooks/api/Post";
import { processLogin } from "../../lib/utils";
import { useFormik } from "formik";
import { signInSchema } from "../../schema/authentication/authenticationSchema";
import { NavLink, useNavigate } from "react-router";
import { FiLoader } from "react-icons/fi";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { logo } from "../../assets/export";
import { loginValues } from "../../init/authentication/authentication";
import { ErrorToast } from "../../components/global/Toaster";
import axios from "../../axios";
import { AppContext } from "../../context/AppContext";
const Login = () => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
const navigate = useNavigate();
const [loading,setloading] = useState(false)
const {handleLogin} = useContext(AppContext)

  const { values, handleBlur, handleChange, handleSubmit, errors, touched } =
    useFormik({
      initialValues: loginValues,
      validationSchema: signInSchema,
      validateOnChange: true,
      validateOnBlur: true,
      onSubmit: async (values, action) => {
        try {
          setloading(true)
          const response = await axios.post("/auth/adminSignIn", {
            email: values.email,
            password: values.password,
          });
          
          if (response?.status === 200) {
            handleLogin(response?.data)
            console.log(response,"response")
            
            navigate("/dashboard");
           
          }
        } catch (err) {
          ErrorToast(
            err.response?.data?.message || "Login failed. Please try again."
          );
        } finally {
          setloading(false);
        }

        // Use the loading state to show loading spinner
        // Use the response if you want to perform any specific functionality
        // Otherwise you can just pass a callback that will process everything
      },
    });
  return (
    <div className="flex w-full max-w-[420px] flex-col px-6 py-10">
      <img src={logo} alt="Deposits Back" className="h-10 w-auto self-start" />
      <div className="mt-8">
        <h2 className="text-3xl font-semibold tracking-tight text-ink-900">Admin Log In</h2>
        <p className="mt-1.5 text-sm text-ink-500">Welcome back. Sign in to manage Deposits Back.</p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit(e);
        }}
        className="mt-6 flex w-full flex-col items-start gap-4"
      >
        <div className="flex w-full flex-col items-start gap-1.5">
          <label htmlFor="email" className="text-sm font-medium text-ink-700">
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
            placeholder="Username"
          />
          {errors.email && touched.email ? (
            <p className="text-xs font-medium text-red-600">{errors.email}</p>
          ) : null}
        </div>

        <div className="flex w-full flex-col items-start gap-1.5">
          <label htmlFor="password" className="text-sm font-medium text-ink-700">
            Password
          </label>
          <div
            className={`relative flex h-11 w-full items-center rounded-xl border bg-white transition focus-within:ring-4 ${
              errors?.password && touched?.password
                ? "border-red-500 focus-within:ring-red-500/10"
                : "border-ink-200 focus-within:border-brand-500 focus-within:ring-brand-500/10"
            }`}
          >
            <input
              type={isPasswordVisible ? "text" : "password"}
              id="password"
              name="password"
              value={values.password}
              onChange={handleChange}
              onBlur={handleBlur}
              className="h-full w-full bg-transparent px-3.5 text-sm text-ink-900 outline-none placeholder:text-ink-400"
              placeholder="Password"
            />
            <button
              type="button"
              onClick={() => setIsPasswordVisible((prev) => !prev)}
              className="flex h-full w-11 shrink-0 items-center justify-center text-ink-400 hover:text-ink-700"
            >
              {isPasswordVisible ? <FaRegEyeSlash /> : <FaRegEye />}
            </button>
          </div>
          {errors.password && touched.password ? (
            <p className="text-xs font-medium text-red-600">
              {errors.password}
            </p>
          ) : null}
        </div>

        <div className="-mt-1 flex w-full items-center justify-end">
          <NavLink
            to={"/auth/forgotpassword"}
            className="text-sm font-medium text-brand-600 hover:text-brand-800"
          >
            Forgot Password?
          </NavLink>
        </div>
<div className="flex w-full">

        <button
          type="submit"
          className="btn-primary h-11 w-full"
          >
          <span>Log In</span>
          {loading && <FiLoader className="animate-spin text-lg " />}
        </button>
          </div>

       
      </form>
    </div>
  );
};

export default Login;
