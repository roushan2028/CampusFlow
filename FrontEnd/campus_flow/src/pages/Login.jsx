import React, { useState } from "react";
import { GraduationCap, Eye, EyeOff } from "lucide-react";
import { Link } from "react-router-dom";

import api from "../api/axiosInstance.js"
import toast from "react-hot-toast"

import { useNavigate } from "react-router-dom";


export default function Login() {

  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [loading,setLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async(e) => {
    e.preventDefault();

    try{

      setLoading(true);

      const response = await api.post("/auth/login",{
        email:formData.email,
        password:formData.password
      })

      toast.success(response.data.message);

      navigate("/dashboard")

    }catch(error){
      toast.error(
        error.response?.data?.message || "Login Failes"
      )
    }finally{
      setLoading(false);
    }



  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4 ">
      <div className="w-full max-w-6xl min-h-600px grid grid-cols-1 md:grid-cols-2 rounded-3xl overflow-hidden shadow-xl">
        {/* Left branding panel */}
        <div className="bg-linear-to-br from-blue-900 to-slate-950 text-white p-10 flex flex-col justify-center">
          {/* We will build this next */}
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center">
              <GraduationCap size={22} />
            </div>

            <span className="font-semibold text-lg tracking-wide">
              CampusFlow
            </span>
          </div>

          {/* Main heading */}
          <h1 className="font-serif text-3xl md:text-4xl font-bold leading-tight mb-5">
            Your campus, connected in one place.
          </h1>

          {/* Description */}
          <p className="text-blue-100/80 text-sm md:text-base leading-relaxed mb-8 max-w-lg">
            Manage campus resources, book facilities, stay updated on
            announcements, and collaborate with your campus community — all in
            one place.
          </p>

          {/* Features */}
          <div className="space-y-5 text-sm text-blue-100/90">
            <div className="flex items-center gap-3">
              <span>✓</span>
              <span>Easy campus resource bookings</span>
            </div>

            <div className="flex items-center gap-3">
              <span>✓</span>
              <span>Real-time notifications and updates</span>
            </div>

            <div className="flex items-center gap-3">
              <span>✓</span>
              <span>Secure student and admin access</span>
            </div>
          </div>
        </div>

        {/* Right login panel */}
        <div className="bg-slate-50 p-8 md:p-12 flex items-center justify-center">
          {/* We will build the form here */}
          <div className="w-full max-w-sm">
            {/* Heading */}
            <div className="mb-8">
              <h2 className="font-serif text-3xl font-bold text-slate-800 mb-2">
                Welcome back
              </h2>

              <p className="text-sm text-slate-500">
                Sign in to your CampusFlow account
              </p>
            </div>

            {/* Login form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Email
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="student@university.edu"
                  required
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Password
                </label>

                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    required
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 pr-12 text-sm outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-800"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>


                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-blue-800 py-3 text-sm font-semibold text-white transition hover:bg-blue-900"
              >
                {loading?"Signing In..." : "Sign In"}
              </button>
            </form>

            {/* Signup navigation */}
            <p className="mt-6 text-center text-sm text-slate-500">
              Don't have an account?{" "}
              <Link
                to="/signup"
                className="font-semibold text-blue-800 hover:underline"
              >
                Sign up
              </Link>
            </p>

            {/* Divider */}
            <div className="flex items-center gap-4 my-6">
              <div className="flex-1 border-t border-slate-200"></div>
              <span className="text-xs text-slate-400">OR</span>
              <div className="flex-1 border-t border-slate-200"></div>
            </div>

            {/* Google Login */}
            <button
              type="button"
              className="w-full flex items-center justify-center gap-3
                  rounded-xl border border-slate-200 bg-white py-3
                  text-sm font-medium text-slate-700
                  hover:bg-slate-50 transition"
            >
              <img
                src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
                alt="Google"
                className="w-5 h-5"
              />
              Continue with Google
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
