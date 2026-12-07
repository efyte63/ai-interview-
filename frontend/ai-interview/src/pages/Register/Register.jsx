import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import api from "../../axios.js";
import "../Login/login.css";

const Register = () => {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await api.post("/auth/register", {
        username,
        email,
        password,
      });

      const data = response.data;

      alert(data.message || "Registration successful");
      navigate("/");
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="flex min-h-screen w-full flex-col md:flex-row">
      {/* LEFT SIDE */}
      <div className="relative flex min-h-[65vh] w-full flex-col overflow-hidden bg-black px-6 py-8 text-white sm:px-10 sm:py-10 md:min-h-screen md:w-1/2 md:px-8 lg:px-12 xl:px-14">
        <div className="animate-text relative z-10">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl">
            <span className="text-blue-500">AI</span>
            <span className="text-white"> Interact</span>
            <span className="text-blue-500">.</span>
          </h1>
        </div>

        <div className="animate-text relative z-10 mt-12 sm:mt-16 md:mt-20 lg:mt-12">
          <h2 className="max-w-xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-4xl lg:text-5xl xl:text-6xl">
            The smarter way to
            <br className="hidden sm:block" />
            prepare for your
            <br className="hidden sm:block" />
            <span className="text-blue-500">next big interview.</span>
          </h2>

          <p className="mt-6 max-w-xl text-base font-medium leading-relaxed tracking-wide text-gray-300 sm:text-lg lg:text-xl">
            Practice real-world interviews with your personal AI interviewer.
            Get personalized questions, improve your communication, and build
            the confidence to stand out.
          </p>

          <p className="mt-5 text-sm font-medium text-blue-400 sm:text-base">
            Your next opportunity starts with better preparation.
          </p>
        </div>

        <div className="pointer-events-none absolute bottom-24 left-5 select-none text-6xl font-black tracking-tighter text-blue-500/[0.04] sm:text-8xl md:text-7xl lg:text-8xl xl:text-[110px]">
          INTERACT
        </div>

        <div className="animate-text relative z-10 mt-auto pt-12 text-xs text-gray-400 sm:text-sm">
          © 2026 AI Interact. All rights reserved.
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex min-h-[75vh] w-full items-center justify-center bg-black px-5 py-10 sm:px-8 md:min-h-screen md:w-1/2 md:px-6 lg:px-10">
        <div className="w-full max-w-[400px] rounded-[30px] bg-white p-6 sm:rounded-[40px] sm:p-8 lg:min-h-[65vh] lg:p-7">
          {/* HEADING */}
          <div className="mb-7 text-center sm:mb-8 lg:mt-5">
            <h1 className="text-2xl font-bold tracking-tight text-[#171717] sm:text-3xl">
              Create Account
            </h1>

            <p className="mt-2 text-sm text-gray-500 sm:text-base">
              Join us and get started today
            </p>
          </div>

          {/* FORM */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* USERNAME */}
            <div>
              <label className="animate-text mb-2 block text-sm font-medium text-gray-700">
                Username
              </label>

              <input
                type="text"
                placeholder="Enter username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition-all placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10"
              />
            </div>

            {/* EMAIL */}
            <div>
              <label className="animate-text mb-2 block text-sm font-medium text-gray-700">
                Email Address
              </label>

              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition-all placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10"
              />
            </div>

            {/* PASSWORD */}
            <div>
              <label className="animate-text mb-2 block text-sm font-medium text-gray-700">
                Password
              </label>

              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition-all placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10"
              />
            </div>

            {/* SUBMIT */}
            <button
              type="submit"
              className="w-full rounded-lg bg-gradient-to-r from-blue-600 to-blue-500 py-3 text-sm font-semibold text-white shadow-md shadow-blue-500/20 transition-all duration-200 hover:from-blue-700 hover:to-blue-600 hover:shadow-lg active:scale-[0.98]"
            >
              Create Account
            </button>
          </form>

          {/* LOGIN LINK */}
          <p className="mt-6 text-center text-sm text-gray-500">
            Already have an account?{" "}
            <Link
              to="/"
              className="font-semibold text-blue-600 hover:text-blue-800 hover:underline"
            >
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
