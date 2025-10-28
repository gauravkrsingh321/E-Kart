import axios from 'axios';
import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast';
import { useNavigate, useParams } from 'react-router'

const VerifyEmail = () => {
  const [status, setStatus] = useState("Verifying...")
  const {token} = useParams();
  const navigate = useNavigate()


  useEffect(()=>{
    const VerifyEmail = async () =>{
    try {
      const res = await axios.post(`${import.meta.env.VITE_BASE_URL}/user/verify`,{},{
        headers:{
          Authorization: `Bearer ${token}`
        }
      })
      if(res.data.success) {
        setStatus("✅ Email Verified Successfully")
        setTimeout(() => {
          navigate("/login")
        }, 2000);
      }
    } catch (error) {
      toast.error(error.response.data.message);
      setStatus("❌ Verification failed. Please try again")
    }
  }
    VerifyEmail();
  },[token,navigate])

  return (
    <div className='relative w-full h-[760px] bg-pink-100 overflow-hidden'>
      <div className='min-h-screen flex items-center justify-center'>
        <div className='bg-white p-6 rounded-2xl shadow-md text-center w-[90%] max-w-md'>
          <h2 className='text-xl font-semibold text-gray-800'>{status}</h2>
        </div>
      </div>
    </div>
  )
}

export default VerifyEmail