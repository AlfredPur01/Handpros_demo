import AuthCard from "../components/Auth/AuthCard.jsx";
import AuthButton from "../components/Auth/AuthButton.jsx";
import AuthAside from "../components/Auth/AuthAside.jsx";
import { GiConfirmed } from "react-icons/gi";
import { Link, useNavigate } from "react-router-dom";
import Logo from '../assets/header/logo.png';

export default function ResetPassword() {
  const navigate = useNavigate();

  const handleContinue = (e) => {
    e.preventDefault();
    navigate("/auth/login");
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
            <GiConfirmed className="mx-auto text-[#27D095] text-8xl mb-2" />
            <h2 className="text-2xl font-bold text-[#050F24] font-IBM-plex-sans">
              Reset Successfully
            </h2>
          </div>

          <form onSubmit={handleContinue} className="space-y-4">
            <div className="text-center">
              <p className="text-center">
                Your Elegent log in password has been updated successfully
              </p>
            </div>
            <AuthButton>Continue to login</AuthButton>
          </form>
        </AuthCard>

        {/* Right */}
        <AuthAside Paragraph={"Your"} Span={"Password Updated"} />
      </div>
    </div>
  );
}