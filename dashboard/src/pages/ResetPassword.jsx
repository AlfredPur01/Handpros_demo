import AuthCard from "../components/Auth/AuthCard.jsx";
import AuthInput from "../components/Auth/AuthInput.jsx";
import AuthButton from "../components/Auth/AuthButton.jsx";
import AuthAside from "../components/Auth/AuthAside.jsx";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import Logo from '../assets/header/logo.png';

export default function ResetPassword() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleResetPassword = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setError("");
    // TODO:
    // - validate passwords
    // - call reset API
    // - show loading state
    navigate("/auth/confirm-password");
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
              Reset Password
            </h2>
          </div>

          <form onSubmit={handleResetPassword} className="space-y-4">
            <AuthInput
              label="Password"
              type="password"
              placeholder="Enter new password"
              icon={null}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <AuthInput
              label="Password"
              type="password"
              placeholder="Confirm password"
              icon={null}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />

            {error && (
              <p className="text-sm text-red-600 text-center">
                {error}
              </p>
            )}
            <AuthButton>Reset Password</AuthButton>
            <div className="text-center text-sm my-5 space-x-2 font-IBM-plex-sans">
              <span>Back to</span><a href="/auth/login" className="text-[#1C77F3]">Log in</a>
            </div>
          </form>
        </AuthCard>

        {/* Right */}
        <AuthAside Paragraph={"Hello"} Span={"Reset Password"} />
      </div>
    </div>
  );
}