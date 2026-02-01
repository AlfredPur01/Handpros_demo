import { CiSearch } from "react-icons/ci";
import { useOutletContext } from "react-router-dom";
import { FaBars } from "react-icons/fa";

const Header = () => {
  const { toggleSidebar } = useOutletContext();

  return (
    <div className="flex flex-col md:flex-row justify-between w-full p-4 md:p-0">
      <div className="flex items-center justify-between md:justify-start w-full md:w-auto space-x-4 md:space-x-6">

        {/* Toggle Button - only visible on mobile */}
        <button onClick={toggleSidebar} className="md:hidden text-xl bg-[#30E7D5] p-3 rounded-full flex justify-center items-center">
          <FaBars />
        </button>

        {/* Dashboard title - hidden on mobile */}
        <h3 className="hidden md:block md:font-bold md:text-lg font-IBM-plex-sans">Dashboard</h3>

        {/* Search bar */}
        <div className="flex-1 md:flex-none bg-white rounded-3xl flex items-center space-x-2 md:space-x-1 border border-gray-400 pr-3 md:pr-5">
          <input
            type="text"
            className="flex-1 bg-transparent focus:outline-none border-none px-3 py-2 md:px-10 md:py-2"
            placeholder="Search..."
          />
          <span>
            <CiSearch className="text-xl" />
          </span>
        </div>
      </div>

      {/* Profile section */}
      <div className="flex items-center justify-between md:justify-end mt-4 md:mt-0 space-x-2">
        <img src="/Admins/roselle.jpg" alt="" className="h-14 w-14 rounded-full object-cover" />
        <div className="hidden md:flex flex-col text-[#33314B] font-Poppins">
          <span>Roselle Ehrman</span>
          <span className="text-sm">Super Admin</span>
        </div>
      </div>
    </div>
  )
}

export default Header