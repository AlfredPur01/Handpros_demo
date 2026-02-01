import { useEffect, useState } from "react";
import { ImStatsBars } from "react-icons/im";
import { BsBank2 } from "react-icons/bs";
import { FaUserPlus } from "react-icons/fa";
import { IoIosBed } from "react-icons/io";
import { TfiStatsUp } from "react-icons/tfi";

const Stats = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/stats")
      .then(res => res.json())
      .then(data => setStats(data))
      .catch(err => console.error(err));
  }, []);

  if (!stats) return <p>Loading stats...</p>;

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 font-IBM-plex-sans">

      {/* Bookings */}
      <div className="flex p-3 items-center gap-6 bg-white rounded-lg shadow-sm">
        <div className="bg-[#2BBBE6] p-4 rounded-lg">
          <IoIosBed className="text-white" size={30} />
        </div>
        <div>
          <span>Bookings</span>
          <span className="block font-bold">{stats.bookings.total}</span>
          <span className="text-[#1c77f3] text-sm flex gap-2">
            <TfiStatsUp /> {stats.bookings.change}%
          </span>
        </div>
      </div>

      {/* Today's Users */}
      <div className="flex p-3 items-center gap-6 bg-white rounded-lg shadow-sm">
        <div className="bg-[#2BBBE6] p-4 rounded-lg">
          <ImStatsBars className="text-white" size={30} />
        </div>
        <div>
          <span>Today's Users</span>
          <span className="block font-bold">{stats.todayUsers.total}</span>
          <span className="text-[#1c77f3] text-sm flex gap-2">
            <TfiStatsUp /> {stats.todayUsers.change}%
          </span>
        </div>
      </div>

      {/* Revenue */}
      <div className="flex p-3 items-center gap-6 bg-white rounded-lg shadow-sm">
        <div className="bg-[#2BBBE6] p-4 rounded-lg">
          <BsBank2 className="text-white" size={30} />
        </div>
        <div>
          <span>Revenue</span>
          <span className="block font-bold">${stats.revenue.total}</span>
          <span className="text-[#1c77f3] text-sm flex gap-2">
            <TfiStatsUp /> {stats.revenue.change}%
          </span>
        </div>
      </div>

      {/* Analysis */}
      <div className="flex p-3 items-center gap-6 bg-white rounded-lg shadow-sm">
        <div className="bg-linear-to-r from-[#FFBE85] to-[#FA7C0B] p-4 rounded-lg">
          <FaUserPlus className="text-white" size={30} />
        </div>
        <div>
          <span>Analysis</span>
          <span className="block font-bold">{stats.analysis.total}</span>
          <span className="text-[#1c77f3] text-sm flex gap-2">
            <TfiStatsUp /> {stats.analysis.change}%
          </span>
        </div>
      </div>

    </div>
  );
};

export default Stats;
