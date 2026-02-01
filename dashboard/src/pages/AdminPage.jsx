import { useOutletContext } from "react-router-dom";
import { FaBars } from "react-icons/fa";
import { CiSearch } from "react-icons/ci";
import { useState } from "react";
import { motion as Motion } from 'framer-motion';

import AdminTable from "../components/AdminTable.jsx";
import AdminDetail from "../components/AdminDetail.jsx";

const AdminPage = () => {
  const { toggleSidebar } = useOutletContext();
  const [selectedAdmin, setSelectedAdmin] = useState(null);

  const pageVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <>
      <Motion.div
        className="flex flex-col md:flex-row justify-between w-full p-4 md:p-0"
        initial="hidden"
        animate="visible"
        variants={pageVariants}
      >
        <div className="flex items-center justify-between md:justify-start w-full md:w-auto space-x-4 md:space-x-6">
          {/* Toggle Button */}
          <button
            onClick={toggleSidebar}
            className="md:hidden text-xl bg-[#30E7D5] p-3 rounded-full flex justify-center items-center"
          >
            <FaBars />
          </button>

          {/* Dashboard title */}
          <h3 className="hidden md:block md:font-bold md:text-lg font-IBM-plex-sans">
            All Admin
          </h3>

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

        {/* Profile */}
        <div className="flex items-center justify-between md:justify-end mt-4 md:mt-0 space-x-2">
          <Motion.img
            src="/Admins/roselle.jpg"
            alt=""
            className="h-14 w-14 rounded-full object-cover"
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ type: "spring", stiffness: 300 }}
          />
          <div className="hidden md:flex flex-col text-[#33314B] font-Poppins">
            <span>Roselle Ehrman</span>
            <span className="text-sm">Super Admin</span>
          </div>
        </div>
      </Motion.div>

      {/* Admin Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:mt-10 mt-5">
        {/* Table */}
        <Motion.div
          className="md:col-span-2"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <AdminTable onSelectAdmin={setSelectedAdmin} />
        </Motion.div>

        {/* Details */}
        <Motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <AdminDetail admin={selectedAdmin} />
        </Motion.div>
      </div>
    </>
  );
};

export default AdminPage;
