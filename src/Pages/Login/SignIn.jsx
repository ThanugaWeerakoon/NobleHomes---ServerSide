import React, { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import coverImg from "../../assets/signInBg.jpeg";
import { IoKeyOutline, IoEyeOutline, IoEyeOffOutline, IoMailOutline } from "react-icons/io5";
import { useAuth } from "../../context/AuthContext";

const SignIn = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const { user, signIn, resetPassword } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  if (user) {
    return <Navigate to={from} replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      const { error: signInError } = await signIn(email.trim(), password);
      if (signInError) {
        setError(signInError.message);
        return;
      }
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message || "Failed to sign in.");
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!email.trim()) {
      setError("Enter your email address first to reset your password.");
      return;
    }

    const { error: resetError } = await resetPassword(email.trim());
    if (resetError) {
      setError(resetError.message);
    } else {
      setMessage("Password reset link sent. Check your email.");
    }
  };

  const toggleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="w-full h-screen flex items-start">
      {/* Right side with Login Form */}
      <div className="w-1/2 h-full bg-[#F5F5F5] flex flex-col p-20 justify-center items-center">
        <div className="mb-6 text-center">
          <h1 className="text-[15px] font-bold uppercase font-moul">Homescape</h1>
          <span className="tracking-widest text-[15px] font-bold uppercase font-moul">H a v e n</span>
        </div>

        <div className="w-full flex flex-col mb-4">
          <h3 className="text-3xl font-semibold mb-2 flex items-center justify-center">Sign In</h3>
          <p className="text-base mb-2 flex items-center justify-center">Welcome Back! Please enter your details.</p>
        </div>

        <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-6">
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded text-sm">
              {error}
            </div>
          )}
          {message && (
            <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-2 rounded text-sm">
              {message}
            </div>
          )}

          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3">
              <IoMailOutline className="text-gray-400" />
            </span>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 pl-10 border border-gray-300 rounded-lg"
              placeholder="Email"
              required
            />
          </div>

          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3">
              <IoKeyOutline className="text-gray-400" />
            </span>
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 pl-10 pr-10 border border-gray-300 rounded-lg"
              placeholder="Password"
              required
            />
            <span className="absolute inset-y-0 right-0 flex items-center pr-3 cursor-pointer" onClick={toggleShowPassword}>
              {showPassword ? <IoEyeOutline className="text-gray-400" /> : <IoEyeOffOutline className="text-gray-400" />}
            </span>
          </div>

          <div className="flex justify-between items-center">
            <button
              type="button"
              onClick={handleForgotPassword}
              className="text-blue-500 hover:underline font-semibold text-sm"
            >
              Forgot password?
            </button>
            <div className="flex items-center">
              <input type="checkbox" className="w-4 h-4 mr-2" />
              <p className="text-sm">Remember Me</p>
            </div>
          </div>

          <div className="flex justify-center">
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-black hover:bg-gray-800 disabled:opacity-60 text-white font-bold py-3 px-4 rounded-lg"
            >
              {loading ? "Signing in..." : "Login"}
            </button>
          </div>

          <div className="text-center">
            <p className="text-gray-600">
              Don't have an account?{" "}
              <Link to="/register" className="text-blue-500 hover:underline font-semibold">Sign Up</Link>
            </p>
          </div>
        </form>
      </div>

      {/* Left side with Image */}
      <div className="relative w-1/2 h-[690px] flex flex-col m-5 ">
        <img src={coverImg} alt="Cover" className="w-full h-full object-cover rounded-lg" />
      </div>
    </div>
  );
};

export default SignIn;