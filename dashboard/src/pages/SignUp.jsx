import AuthCard from "../components/Auth/AuthCard.jsx";
import AuthInput from "../components/Auth/AuthInput.jsx";
import AuthButton from "../components/Auth/AuthButton.jsx";
import AuthAside from "../components/Auth/AuthAside.jsx";
import { Mail, UserRound } from "lucide-react";
import { Link } from "react-router-dom";
import Logo from '../assets/header/logo.png';

export default function SignUp() {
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
              Signup
            </h2>
            {/* <p className="text-sm text-gray-500">
              Sign in to continue
            </p> */}
          </div>

          <form className="space-y-4">
            <AuthInput
              label="Name"
              type="text"
              placeholder="Enter your full name"
              icon={UserRound}
            />

            <AuthInput
              label="Email"
              type="email"
              placeholder="admin@handypros.com"
              icon={Mail}
            />

            <AuthInput
              label="Password"
              type="password"
              placeholder="Create password"
              icon={null}
            />

            {/* <div className="flex justify-between text-sm">
              <span />
              <a
                href="/reset-password"
                className="text-blue-600 hover:underline"
              >
                Forgot password?
              </a>
            </div> */}

            <AuthButton>Sign up</AuthButton>
            <div className="text-center text-sm my-5 space-x-2 font-IBM-plex-sans">
              <span>Already have an account?</span><a href="/auth/login" className="text-[#1C77F3]">Log in</a>
            </div>
          </form>
        </AuthCard>

        {/* Right */}
        <AuthAside Paragraph={"Hello"} Span={"Register Yourself"} />
      </div>
    </div>
  );
}
