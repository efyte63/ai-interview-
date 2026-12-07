import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../axios.js";
import "./login.css";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState(""); 
  const [bool, setbool] = useState(false);
  

  const loginUser = async (loginEmail, loginPassword) => {
    try {
      const response = await api.post("/auth/login", {
        email: loginEmail,
        password: loginPassword,
      });

      const data = response.data;

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      alert("Login successful");
      navigate("/Homepage");
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await loginUser(email, password);
  };

  const handleGuestLogin = async () => {
    setbool(true);
    await loginUser("new@gmail.com", "123456");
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
          <div className="mb-8 text-center sm:mb-10 lg:mt-10">
            <h1 className="text-2xl font-bold tracking-tight text-black sm:text-3xl">
              Welcome back!
            </h1>

            <p className="mt-2 text-sm text-gray-500 sm:text-base">
              Sign in to your account to continue
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="animate-text mb-2 block text-sm font-medium text-gray-700 lg:text-[25px]">
                Email Address
              </label>

              <input
                type="email"
                placeholder="your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition-all placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10"
              />
            </div>
            <div>
              <label className="animate-text mb-2 block text-sm font-medium text-gray-700 lg:text-[25px]">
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
            {/* NORMAL LOGIN */}
            <button
              type="submit"
              className="w-full rounded-lg bg-gradient-to-r from-blue-600 to-blue-500 py-3 text-sm font-semibold text-white shadow-md shadow-blue-500/20 transition-all duration-200 hover:from-blue-700 hover:to-blue-600 hover:shadow-lg active:scale-[0.98]"
            >
              Sign In
            </button>
            {/* GUEST LOGIN */}
            {bool ? (
              <button
                type="button"
                disabled={true}
                onClick={handleGuestLogin}
                className="w-full rounded-lg border border-gray-300 bg-white py-3 text-sm font-semibold text-gray-800 transition-all duration-200 hover:bg-gray-100 active:scale-[0.98]"
              >
                ... In Process
              </button>
            ) : (
              <button
                type="button"
                onClick={handleGuestLogin}
                className="w-full rounded-lg border border-gray-300 bg-white py-3 text-sm font-semibold text-gray-800 transition-all duration-200 hover:bg-gray-100 active:scale-[0.98]"
              >
                Login as Guest
              </button>
            )}
          </form>

          <p className="mt-6 text-center text-sm text-gray-500">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="font-semibold text-blue-600 hover:text-blue-800 hover:underline"
            >
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
