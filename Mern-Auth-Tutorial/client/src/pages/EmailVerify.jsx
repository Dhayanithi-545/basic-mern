import React, { useContext, useEffect } from "react";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { AppContent } from "../context/AppContext";
import { toast } from "react-toastify";

const EmailVerify = () => {
  const navigate = useNavigate();

  axios.defaults.withCredentials = true
  const {backendUrl, isLoggedin, userData, getUserData} = useContext(AppContent)

  
  const inputRefs = React.useRef([])

  const handleInput = (e, index)=>{
    if(e.target.value.length > 0 && index < inputRefs.current.length - 1){
      inputRefs.current[index + 1].focus();
    }
  }

  const handleKeyDown = (e, index) =>{
    if(e.key === 'Backspace' && e.target.value === '' && index > 0){
      inputRefs.current[index -1].focus();
    }
  }

  const handlePaste = (e) => {
    const paste = e.clipboardData.getData('text')
    const pasteArray = paste.split('');
    pasteArray.forEach((char, index) => {
      if(inputRefs.current[index]){
        inputRefs.current[index].value = char;
      }
    });
  }

  const onSubmitHandler = async (e) => {
    try {
      e.preventDefault();
      const otpArray = inputRefs.current.map(e=> e.value)
      const otp = otpArray.join('')

      const {data} = await axios.post(backendUrl + '/api/auth/verify-account', {otp})

      if(data.success){
        toast.success(data.message)
        getUserData()
        navigate('/')
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  useEffect(()=>{
    isLoggedin && userData && userData.isAccountVerified && navigate('/')

  },[isLoggedin, userData])
  return (


    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white">
      {/* Logo */}
      <img
        onClick={() => navigate("/")}
        src={assets.logo}
        alt="Logo"
        className="absolute top-5 left-5 sm:left-10 w-12 sm:w-16 cursor-pointer transition-transform transform hover:scale-110"
      />

      {/* Verification Form */}
      <form onSubmit={onSubmitHandler} className="bg-white bg-opacity-10 backdrop-blur-lg shadow-lg p-8 rounded-2xl w-[90%] sm:w-96 text-center border border-gray-500">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2 text-white">Verify Your Email</h1>
        <p className="text-gray-800 mb-6 text-sm sm:text-base">Enter the 6-digit code sent to your email</p>

        {/* OTP Input Fields */}
        <div onPaste={handlePaste} className="flex justify-center gap-3 mb-6">
          {Array(6)
            .fill(0)
            .map((_, index) => (
              <input
                type="text"
                maxLength="1"
                key={index}
                className="w-12 h-12 text-center text-xl font-semibold border border-gray-400 bg-gray-700 text-white rounded-md outline-none focus:border-green-400 focus:ring focus:ring-green-300 transition-all"
                ref={e=> inputRefs.current[index] = e}
                onInput={(e)=> handleInput(e, index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
              />
            ))}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-green-500 text-white font-bold py-2 rounded-lg shadow-md hover:bg-green-600 transition-all duration-300"
        >
          Verify OTP
        </button>
      </form>
    </div>
  );
};

export default EmailVerify;
