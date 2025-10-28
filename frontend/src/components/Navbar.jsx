import React from 'react'
import logo from "../assets/logo.webp"
import { Link, useNavigate } from 'react-router'
import { ShoppingCart } from 'lucide-react'
import { Button } from './ui/button'
import axios from 'axios'
import toast from 'react-hot-toast'
import { useDispatch, useSelector } from 'react-redux'
import { setUser } from '@/redux/userSlice'


const Navbar = () => {
  const {user} = useSelector((state)=>state.user)
  const accessToken = localStorage.getItem("accessToken")
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const logout = async () => {
    try {
      const res = await axios.post("http://localhost:3000/user/logout",{},{
        headers: {
          Authorization: `Bearer ${accessToken}`
        }
      })
      if(res.data.success) {
        localStorage.removeItem("accessToken")
        dispatch(setUser(null))
         toast.success(res.data.message)
      }
    } 
    catch (error) {
      toast.error(error.response.data.message)
    }
  }
  return (
    <header className='bg-pink-50 fixed w-full z-20 border-b border-pink-200'>
      <div className='max-w-7xl mx-auto flex justify-between items-center py-3'>
        {/* logo section */}
        <div>
          <img src={logo} alt="Logo" className='w-[100px]'/>
        </div>
        {/* nav section */}
        <nav className='flex gap-10 justify-between items-center'>
          <ul className='flex gap-7 items-center text-xl font-semibold'>
            <Link to={'/'}><li>Home</li></Link>
            <Link to={'/products'}><li>Products</li></Link>
            {
              user && <Link to={`/profile/${user._id}`}><li>Hello, {user.firstName}</li></Link>
            }
          </ul>
          <Link to={'/cart'} className='relative'>
          <ShoppingCart/>
          <span className='bg-pink-500 rounded-full absolute text-white -top-3 -right-5 px-2'>0</span>
          </Link>
          {
            user ? <Button onClick={logout} className="bg-pink-600 text-white cursor-pointer">Logout</Button> : 
            <Button onClick={()=>navigate("/login")} className="bg-linear-to-tl from-blue-600 to-purple-600 text-white cursor-pointer">Login</Button>
          }
        </nav>
      </div>
    </header>
  )
}

export default Navbar