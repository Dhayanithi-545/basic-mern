import React, { useContext, useState } from 'react';
import { assets } from '../assets/assets';
import { useNavigate } from 'react-router-dom';
import { AppContent } from '../context/AppContext';
import axios from 'axios'
import {toast} from 'react-toastify'

const Login = () => {
  const [state, setState] = useState('Sign Up');
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const navigate = useNavigate();

  const {backendUrl, setIsLoggedin, getUserData} = useContext(AppContent)


  const onSubmitHandler = async (e) => {
    try {
      e.preventDefault();

      axios.defaults.withCredentials  =true
      if(state === 'Sign Up') {
        const  {data} =  await axios.post(backendUrl + '/api/auth/register', {name, email, password})
        if(data.success){
          setIsLoggedin(true)
          getUserData()
          navigate('/')
        } else {
          toast.error(data.message)
        }
      } 
      else {
        const  {data} =  await axios.post(backendUrl + '/api/auth/login', {email, password})
        if(data.success){
          setIsLoggedin(true)
          getUserData()
          navigate('/')
        } else {
          toast.error(data.message)
        }
      }
    } catch (error) {
      toast.error(error)
      console.log("error in name")
      
    }
  }

  return (
    <div className='flex justify-center items-center min-h-screen bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white'>
      <img onClick={()=> navigate('/')}  src={assets.logo} alt='Logo' className='absolute top-5 left-5 sm:left-10 w-12 sm:w-16' />
      <div className='bg-gray-800 p-8 rounded-lg shadow-lg w-96 max-w-full text-center'>
        <h2 className='text-2xl font-bold'>{state === 'Sign Up' ? 'Create Your Account' : 'Login to Your Account'}</h2>
        <p className='text-gray-400 mt-2'>Join our community and start your journey.</p>

        <form onSubmit={onSubmitHandler}  className='mt-6 space-y-4'>
          {state === 'Sign Up' && (
            <div className='flex items-center bg-gray-700 p-3 rounded-md'>
              <img src={assets.person_image} alt='User' className='w-5 h-5 mr-3' />
              <input value={name}  onChange={(e)=> setName(e.target.value)}  type='text' placeholder='Full Name' required className='bg-transparent focus:outline-none w-full' />
            </div>
          )}
          <div className='flex items-center bg-gray-700 p-3 rounded-md'>
            <img src={assets.mail_icon} alt='Email' className='w-5 h-5 mr-3' />
            <input value={email} onChange={(e)=> setEmail(e.target.value)} type='email' placeholder='Email Id' required className='bg-transparent focus:outline-none w-full' />
          </div>
          <div className='flex items-center bg-gray-700 p-3 rounded-md'>
            <img src={assets.lock_icon} alt='Password' className='w-5 h-5 mr-3' />
            <input value={password} onChange={(e)=> setPassword(e.target.value)} type='password' placeholder='Password' required className='bg-transparent focus:outline-none w-full' />
          </div>
          <p onClick={()=>navigate('/reset-password')}  className='text-sm text-gray-400 text-right cursor-pointer hover:text-gray-200'>Forgot Password?</p>
          <button className='w-full bg-blue-600 hover:bg-blue-700 transition-all py-2 rounded-md text-lg font-semibold'>{state}</button>
        </form>

        {state === 'Sign Up' ? (
          <p className='mt-4 text-gray-400'>Already have an account?
            <span onClick={() => setState('Login')} className='text-blue-400 cursor-pointer hover:underline ml-1'>Login here</span>
          </p>
        ) : (
          <p className='mt-4 text-gray-400'>Don't have an account?
            <span onClick={() => setState('Sign Up')} className='text-blue-400 cursor-pointer hover:underline ml-1'>Signup here</span>
          </p>
        )}
      </div>
    </div>
  );
};

export default Login;
