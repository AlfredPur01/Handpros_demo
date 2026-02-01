import { useEffect, useState } from "react";
import { CiGlobe } from "react-icons/ci";

const BookingsTable = () => {
  const [rows, setRows] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/bookingsByCountry")
      .then(res => res.json())
      .then(data => {
        console.log("BOOKINGS BY COUNTRY 👉", data);
        setRows(data);
      })
      .catch(err => console.error("FETCH ERROR ❌", err));
  }, []);

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="w-full border-b-gray-300 border-b pb-5 mb-3">
        <h2 className="text-lg font-semibold">
          Bookings by country
        </h2>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          {/* Head */}
          <thead className="text-gray-400">
            <tr>
              <th className="py-3 font-medium">
                <CiGlobe className="w-5 h-5" />
              </th>
              <th className="py-3 font-medium">Country</th>
              <th className="py-3 font-medium">Customer</th>
              <th className="py-3 font-medium">Bookings</th>
              <th className="py-3 font-medium">Value</th>
              <th className="py-3 font-medium">Bounce</th>
            </tr>
          </thead>

          {/* Body */}
          <tbody>
            {rows.map((item, index) => (
              <tr
                key={index}
                className="hover:bg-gray-50 transition"
              >
                <td className="py-4">
                  <img
                    src={item.flag}
                    alt={item.country}
                    className="w-5 h-5 object-cover"
                  />
                </td>

                <td className="py-4 font-medium text-gray-800">
                  {item.country}
                </td>

                <td className="py-4 text-gray-600">
                  {item.customers}
                </td>

                <td className="py-4 text-gray-600">
                  {item.bookings}
                </td>

                <td className="py-4 font-medium text-gray-800">
                  {item.value}
                </td>

                <td className="py-4 text-gray-600">
                  {item.bounce}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BookingsTable;
