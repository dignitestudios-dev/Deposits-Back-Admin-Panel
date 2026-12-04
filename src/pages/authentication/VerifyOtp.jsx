import React, { useRef, useState } from "react";
import { NavLink, useNavigate } from "react-router";
import { logo } from "../../assets/export";
import { FaArrowLeftLong } from "react-icons/fa6";
import CountDown from "../../components/authentication/CountDown";
import axios from "../../axios";
import { ErrorToast } from "../../components/global/Toaster";
import { SuccessToast } from "../../components/global/Toaster";
import Cookies from "js-cookie";
import { FiLoader } from "react-icons/fi";
export default function VerifyOtp() {
  const [otp, setOtp] = useState(Array(5).fill(""));
  const inputs = useRef([]);
  const [isActive, setIsActive] = useState(true);
  const [seconds, setSeconds] = useState(300);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const email=sessionStorage.getItem("email");

  // const handleRestart = () => {
  //   setSeconds(30);
  //   setIsActive(true);
  // };


  const verifyOtp = async () => {
    if (loading) return;

    const otpString = otp.join('');
    if (otpString.length !== 5) {
      ErrorToast('Please enter a 5-digit OTP');
      return;
    }

    try {
      setLoading(true);
      const response = await axios.post('/auth/validatePassOTP',{
        email: email,
        code: otpString,
        role:"admin"
      });
     
      if (response?.data?.success) {
      
        let resetToken = response.data.resetToken;
        SuccessToast('OTP verified successfully');
        navigate('/auth/changePassword', { state: { resetToken, email } });
      } else {
        ErrorToast('Invalid OTP. Please try again');
      }
    } catch (error) {
      ErrorToast(error.response?.data?.message || 'Failed to verify OTP');
    } finally {
      setLoading(false);
    }
    setOtp(Array(5).fill(''));
  };




  const handleChange = (e, index) => {
    const { value } = e.target;

    if (/^\d$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      if (index < otp.length - 1) {
        inputs.current[index + 1].focus();
      }
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      const newOtp = [...otp];
      newOtp[index] = "";
      setOtp(newOtp);

      if (index > 0) {
        inputs.current[index - 1].focus();
      }
    }
  };
  const handlePaste = (e) => {
    const pastedData = e.clipboardData.getData("Text");
    if (pastedData.length === otp.length) {
      setOtp(pastedData.split(""));
    }
    e.preventDefault();
  };
  const handleRestart = async () => {
    try {
      // Send email for password reset
      const response = await axios.post(
        "/auth/sendPassOTP",
       
        {
          email:email,
          role:"admin"
        }
      );
     
      if (response?.data?.success) {
        
        
        SuccessToast(response?.data?.message);
        setSeconds(300);
        setIsActive(true);
       setOtp(Array(5).fill(''));
      }
      // Navigate to OTP verificatio
    } catch (error) {
      ErrorToast(
        error.response?.data?.message || "Failed to send reset email"
      );
    }
   
  };
  return (
    <div className="flex w-full max-w-[420px] flex-col px-6 py-10">
      <img src={logo} alt="Deposits Back" className="h-10 w-auto self-start" />
      <div className="mt-8">
        <h2 className="text-3xl font-semibold tracking-tight text-ink-900">Enter the code</h2>
        <p className="mt-1.5 text-sm text-ink-500">
          Enter the 4 digit code sent to your email.
        </p>

        <form onSubmit={(e)=>{
          e.preventDefault();
          verifyOtp();
         
        }} className="mt-6 flex w-full flex-col items-center gap-5">
          <div className="flex w-full items-center justify-between gap-3">
            {otp.map((_, index) => {
              return (
                <input
                  key={index}
                  type="text"
                  maxLength="1"
                  value={otp[index]}
                  onChange={(e) => handleChange(e, index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  onPaste={handlePaste}
                  ref={(el) => (inputs.current[index] = el)}
                  className="h-14 w-full min-w-0 rounded-xl border border-ink-200 bg-white text-center text-2xl font-semibold text-ink-900 outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10"
                />
              );
            })}
          </div>
          <div className="flex w-full">
          <button
            type="submit"
            className="btn-primary h-11 w-full"
          >
            {loading ? <FiLoader size={20} className="animate-spin" /> : <span>Submit</span>}
          </button>
          </div>
          <div className="flex w-full items-center justify-between gap-3">
          <p className="flex h-10 flex-1 items-center justify-center rounded-xl border border-ink-200 text-sm font-medium text-ink-500">
           
            {isActive ? (
              <CountDown
                isActive={isActive}
                setIsActive={setIsActive}
                seconds={seconds}
                setSeconds={setSeconds}
              />
            ) : (
              <button
                type="button"
                onClick={handleRestart}
                className="text-sm font-medium text-brand-600 outline-none hover:text-brand-800"
              >
                Resend Code
              </button>
            )}
          </p>
          <button type="button" onClick={()=>navigate("/auth/forgotPassword")} className="h-10 flex-1 rounded-xl border border-ink-200 text-sm font-medium text-ink-700 outline-none hover:bg-ink-50">Change Email</button>
          </div>          
        </form>
        <p className="mt-6 text-center text-sm text-ink-500">
          
          <NavLink to="/auth/login" className="font-medium text-brand-600 hover:text-brand-800">
            Back to login
          </NavLink>
        </p>
      </div>
    </div>
  );
}
