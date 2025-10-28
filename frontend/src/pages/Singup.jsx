import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { Link, useNavigate } from "react-router";
import toast from "react-hot-toast";
import axios from "axios"

function Singup() {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    firstName:"",
    lastName:"",
    email:"",
    password:""
  });
  const handleChange = (e)=>{
    const {name,value} = e.target;
    setFormData((prev)=>({
      ...prev,
      [name]:value
    }))
  }
  
  const submitHandler = async (e) =>{
    e.preventDefault();
    try {
      setLoading(true)
      const res = await axios.post(`${import.meta.env.VITE_BASE_URL}/user/signup`,formData,{
        headers:{
          "Content-Type":"application/json"
        }
      })
      console.log(res)
      if(res.data.success) {
        navigate("/verify");
        toast.success(res.data.message)
      }
    } catch (error) {
      toast.error(error.response.data.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-pink-100 min-h-screen flex items-center justify-center">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Create your account</CardTitle>
          <CardDescription>
            Enter your details below to create your account
          </CardDescription>
        </CardHeader>
        <CardContent>
            <div className="flex flex-col gap-3">
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input
                  disabled={loading}
                    id="firstName"
                    name="firstName"
                    type="text"
                    className="disabled:bg-gray-950"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="John"
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input
                  disabled={loading}
                    id="lastName"
                    name="lastName"
                    type="text"
                    onChange={handleChange}
                    value={formData.lastName}
                    placeholder="Doe"
                    required
                  />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                disabled={loading}
                  id="email"
                  type="email"
                  name="email"
                  onChange={handleChange}
                  value={formData.email}
                  placeholder="john@example.com"
                  required
                />
              </div>
              <div className="grid gap-2">
                <div className="flex items-center">
                  <Label htmlFor="password">Password</Label>
                </div>
                <div className="relative">
                  <Input
                    disabled={loading}
                    name="password"
                    placeholder="Create your password"
                    id="password"
                    onChange={handleChange}
                    value={formData.password}
                    type={showPassword ? "text":"password"}
                    required
                  />
                  {
                    showPassword ? <EyeOff onClick={()=>setShowPassword(false)} className={`w-5 h-5 absolute right-5 bottom-2 text-gray-700 cursor-pointer ${
          loading ? "opacity-50 pointer-events-none" : ""
        }`}/>:<Eye onClick={()=>setShowPassword(true)} className={`w-5 h-5 absolute right-5 bottom-2 text-gray-700 cursor-pointer ${
          loading ? "opacity-50 pointer-events-none" : ""
        }`}/>
                  }
                </div>
              </div>
            </div>
        </CardContent>
        <CardFooter className="flex-col gap-2">
          <Button onClick={submitHandler} type="submit" className="w-full cursor-pointer bg-pink-600 hover:bg-pink-500">
            {loading ? <><Loader2 className="h-4 w-4 animate-spin mr-2"/>Please Wait</>:"Sign Up"}
          </Button>
          <p className="text-gray-700 text-sm">
            Already have an account ? <Link to="/login" className="hover:underline cursor-pinter text-pink-800">Login</Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}

export default Singup;
