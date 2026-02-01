import AuthCard from "../components/Auth/AuthCard.jsx";
import AuthInput from "../components/Auth/AuthInput.jsx";
import AuthButton from "../components/Auth/AuthButton.jsx";
import AuthAside from "../components/Auth/AuthAside.jsx";
import { Mail } from "lucide-react";
import { Link, useNavigate, Navigate } from "react-router-dom";
import { useState } from "react";
import Logo from '../assets/header/logo.png';



export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Please enter email and password");
      return;
    }

    // TEMP fake credentials
    if (email !== "admin@handypros.com" || password !== "admin123") {
      setError("Invalid email or password");
      return;
    }
    setError("");
    // TEMP: fake login success
    localStorage.setItem("token", "logged-in");

    // Redirect to dashboard
    navigate("/");
  };

  const isAuthenticated = !!localStorage.getItem("token");

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#F5E2D3] bg-cover font-IBM-plex-sans bg-center w-full" style={{ backgroundImage: "url('/authbg.png')" }}>
      <div className="grid grid-cols-1 md:grid-cols-2 overflow-hidden h-auto">
        {/* Left */}
        <AuthCard>
          <Link to="/" className="flex gap-2 mb-8">
            <img src={Logo} alt="logo" width={30} height={30} className='' />
            <h3 className='text-[14px]'>HandPros Hospitality</h3>
          </Link>
          <div className="mb-6 text-center">
            <h2 className="text-xl font-semibold text-[#050F24] font-IBM-plex-sans">
              Login
            </h2>
          </div>

          <form className="space-y-4" onSubmit={handleLogin}>
            <AuthInput
              label="Email"
              type="email"
              placeholder="admin@handypros.com"
              icon={Mail}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <AuthInput
              label="Password"
              type="password"
              placeholder="**********"
              icon={null}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <div className="flex justify-between text-sm">
              <span />
              <a
                href="/auth/reset-password"
                className="text-blue-600 hover:underline"
              >
                Forgot password?
              </a>
            </div>

            {error && (
              <p className="text-red-600 text-sm text-center">
                {error}
              </p>
            )}
            <AuthButton>Login</AuthButton>
            <div className="text-center text-sm my-5 space-x-2 font-IBM-plex-sans">
              <span>Don't have an account?</span><a href="/auth/signup" className="text-[#1C77F3]">Sign up</a>
            </div>
          </form>
        </AuthCard>

        {/* Right */}
        <AuthAside Paragraph={"Hello"} Span={"Welcome Back"} />
      </div>
    </div>
  );
}
