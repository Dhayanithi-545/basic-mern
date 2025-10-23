import React, { useContext, useState, useRef } from "react";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import { AppContent } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";

const ResetPassword = () => {
  const { backendUrl } = useContext(AppContent);
  axios.defaults.withCredentials = true;

  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [isEmailSent, setIsEmailSent] = useState(false);
  const [otp, setOtp] = useState(0);
  const [isOtpSubmitted, setIsOtpSubmitted] = useState(false);

  const inputRefs = useRef([]);

  const handleInput = (e, index) => {
    if (e.target.value.length > 0 && index < inputRefs.current.length - 1) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && e.target.value === "" && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handlePaste = (e) => {
    const paste = e.clipboardData.getData("text").split("");
    paste.forEach((char, index) => {
      if (inputRefs.current[index]) {
        inputRefs.current[index].value = char;
      }
    });
  };

  const onSubmitEmail = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(backendUrl + "/api/auth/send-reset-otp", { email });
      data.success ? toast.success(data.message) : toast.error(data.message);
      data.success && setIsEmailSent(true);
    } catch (error) {
      toast.error(error.message);
    }
  };

  const onSubmitOTP = (e) => {
    e.preventDefault();
    const otpArray = inputRefs.current.map((e) => e.value);
    setOtp(otpArray.join(""));
    setIsOtpSubmitted(true);
  };

  const onSubmitNewPassword = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(backendUrl + "/api/auth/reset-password", { email, otp, newPassword });
      data.success ? toast.success(data.message) : toast.error(data.message);
      data.success && navigate("/login");
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-[#060930] via-[#080A52] to-[#060930] text-white px-4">
      <img
        onClick={() => navigate("/")}
        src={assets.logo}
        alt="Logo"
        className="absolute top-5 left-5 sm:left-10 w-14 sm:w-20 cursor-pointer transition-transform transform hover:scale-110"
      />

      {/* Email Input Form */}
      {!isEmailSent && (
        <form onSubmit={onSubmitEmail} className="bg-[#10143A] shadow-[0_0_20px_rgba(0,255,255,0.5)] p-8 rounded-3xl w-[90%] sm:w-96 text-center border border-[#00E6E6]">
          <h1 className="text-3xl sm:text-4xl font-bold mb-3 text-[#00E6E6]">Reset Password</h1>
          <p className="text-gray-300 mb-6 text-sm sm:text-base">Enter your registered email</p>
          <div className="flex items-center bg-[#0C1136] border border-[#00E6E6] rounded-lg px-4 py-2 mb-4">
            <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Email id" className="w-full bg-transparent text-white outline-none placeholder-gray-400" required />
          </div>
          <button className="w-full bg-[#00E6E6] hover:bg-[#00B8B8] text-black font-bold py-2 rounded-lg shadow-md transition-all duration-300">Submit</button>
        </form>
      )}

      {/* OTP Input Form */}
      {!isOtpSubmitted && isEmailSent && (
        <form onSubmit={onSubmitOTP} className="bg-[#10143A] shadow-[0_0_20px_rgba(255,0,255,0.5)] p-8 rounded-3xl w-[90%] sm:w-96 text-center border border-[#FF00FF]">
          <h1 className="text-3xl sm:text-4xl font-bold mb-3 text-[#FF00FF]">Enter OTP</h1>
          <p className="text-gray-300 mb-6 text-sm sm:text-base">Enter the 6-digit code sent to your email</p>
          <div onPaste={handlePaste} className="flex justify-center gap-3 mb-6">
            {Array(6)
              .fill(0)
              .map((_, index) => (
                <input
                  type="text"
                  maxLength="1"
                  key={index}
                  className="w-12 h-12 text-center text-xl font-semibold border border-[#FF00FF] bg-[#0C1136] text-white rounded-md outline-none focus:border-[#FF00FF] focus:ring focus:ring-[#FF00FF] transition-all"
                  ref={(e) => (inputRefs.current[index] = e)}
                  onInput={(e) => handleInput(e, index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  required
                />
              ))}
          </div>
          <button className="w-full bg-[#FF00FF] hover:bg-[#CC00CC] text-black font-bold py-2 rounded-lg shadow-md transition-all duration-300">Submit</button>
        </form>
      )}

      {/* New Password Form */}
      {isOtpSubmitted && isEmailSent && (
        <form onSubmit={onSubmitNewPassword} className="bg-[#10143A] shadow-[0_0_20px_rgba(255,165,0,0.5)] p-8 rounded-3xl w-[90%] sm:w-96 text-center border border-[#FFA500]">
          <h1 className="text-3xl sm:text-4xl font-bold mb-3 text-[#FFA500]">New Password</h1>
          <p className="text-gray-300 mb-6 text-sm sm:text-base">Enter your new password</p>
          <div className="flex items-center bg-[#0C1136] border border-[#FFA500] rounded-lg px-4 py-2 mb-4">
            <input value={newPassword} onChange={(e) => setNewPassword(e.target.value)} type="password" placeholder="New Password" className="w-full bg-transparent text-white outline-none placeholder-gray-400" required />
          </div>
          <button className="w-full bg-[#FFA500] hover:bg-[#CC8500] text-black font-bold py-2 rounded-lg shadow-md transition-all duration-300">Submit</button>
        </form>
      )}
    </div>
  );
};

export default ResetPassword;
