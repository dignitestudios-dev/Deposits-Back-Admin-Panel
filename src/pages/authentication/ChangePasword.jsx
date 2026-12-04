import React, { useContext, useState } from "react";
import { useLogin } from "../../hooks/api/Post";
import { processLogin } from "../../lib/utils";
import { useFormik } from "formik";

import { NavLink, useLocation, useNavigate } from "react-router";
import { FiLoader } from "react-icons/fi";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { logo } from "../../assets/export";
import { ChangedValues } from "../../init/authentication/authentication";
import { ChangedSchema } from "../../schema/authentication/authenticationSchema";
import UpdatePasswordSuccessfully from "../../components/authentication/UpdatePasswordSuccessFully";
import { AppContext } from "../../context/AppContext";
import axios from "../../axios";
import { ErrorToast } from "../../components/global/Toaster";


const ChangePasword = () => {
  const location = useLocation();
 
  const { resetToken, email } = location.state || {};
 const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

 const { updatePasswordSuccessfully, setUpdatePasswordSuccessfully } = useContext(AppContext);
  // const { loading, postData } = useLogin();

  const { values, handleBlur, handleChange, handleSubmit, errors, touched } =
    useFormik({
      initialValues: ChangedValues,
      validationSchema: ChangedSchema,
      validateOnChange: true,
      validateOnBlur: true,
      onSubmit: async (values, action) => {
        try {
          setLoading(true)
          const data = {
            email: email,
            resetToken: resetToken,
            password: values.password,
            confirmPassword: values.confirmpassword,
            role:"admin"
          };
      
          const response = await axios.post("/auth/updatePassOTP", data);
      
          if (response?.status === 200) {
            setUpdatePasswordSuccessfully(true); 
      
            
            setTimeout(() => {
              setUpdatePasswordSuccessfully(false);
              navigate("/auth/login");
            }, 3000);
          } else {
            ErrorToast(response?.data?.message || "Failed to update password");
          }
        } catch (error) {
          ErrorToast(error?.response?.data?.message || "Failed to update password");
        } finally {
          setLoading(false)
        } 
      },
    });

  return (
    <div className="flex w-full max-w-[420px] flex-col px-6 py-10">
      <img src={logo} alt="Deposits Back" className="h-10 w-auto self-start" />
      <div className="mt-8">
        <h2 className="text-3xl font-semibold tracking-tight text-ink-900">Change Password</h2>
        <p className="mt-1.5 text-sm text-ink-500">Choose a new password for your admin account.</p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit(e);
         
        }}
        className="mt-6 flex w-full flex-col items-start gap-4"
      >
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

        <div className="flex w-full flex-col items-start gap-1.5">
          <label htmlFor="password" className="text-sm font-medium text-ink-700">
            Confirm Password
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
              id="confirmpassword"
              name="confirmpassword"
              value={values.confirmpassword}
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
          {errors.confirmpassword && touched.confirmpassword ? (
            <p className="text-xs font-medium text-red-600">
              {errors.confirmpassword}
            </p>
          ) : null}
        </div>
{/* 
        <div className="w-full -mt-1  flex items-center justify-start">
          <NavLink
            to={"/forgot-password"}
            className="text-[#003897] hover:no-underline hover:text-black text-[14px] font-[500] leading-[20.4px]"
          >
            Forgot Password?
          </NavLink>
        </div> */}
<div className="flex w-full">

        <button
          type="submit"
          className="btn-primary h-11 w-full"
          >
          <span>Change Password</span>
          {loading && <FiLoader className="animate-spin text-lg " />}
        </button>
          </div>

       
      </form>
       <UpdatePasswordSuccessfully />
    </div>
  );
};

export default ChangePasword;
