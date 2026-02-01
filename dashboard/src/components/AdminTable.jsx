import { useState, useEffect } from "react";

const ITEMS_PER_PAGE = 9;

const AdminTable = ({ onSelectAdmin }) => {
  const [admins, setAdmins] = useState([]);
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetch("http://localhost:5000/admins")
      .then(res => res.json())
      .then(data => setAdmins(data))
      .catch(err => console.error("FETCH ERROR ❌", err));
  }, []);

  const start = (page - 1) * ITEMS_PER_PAGE;
  const currentData = admins.slice(start, start + ITEMS_PER_PAGE);
  const totalPages = Math.ceil(admins.length / ITEMS_PER_PAGE);

  return (
    <div className="bg-white rounded-xl px-5 shadow-sm py-5">
      <div className="flex items-center pb-4 border-b border-b-gray-300 py-4">
        <h2 className="text-lg font-semibold font-IBM-plex-sans text-[#33314B]">Listed Admin</h2>
      </div>

      {/* Table */}
      <div className="overflow-x-auto font-Poppins">
        <table className="w-full md:text-sm text-[8px]">
          <thead className="text-left text-gray-400">
            <tr>
              <th className="py-2">Name</th>
              <th>ID</th>
              <th>Role</th>
              <th>Permit</th>
            </tr>
          </thead>

          <tbody className="divide-y">
            {currentData.map((admin) => (
              <tr
                key={admin.id}
                onClick={() => onSelectAdmin(admin)}
                className="text-gray-700 cursor-pointer hover:bg-[#30E7D5] transition border-b-0"
              >
                <td className="py-3 flex items-center gap-3">
                  <img
                    src={admin.avatar}
                    alt={admin.name}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-medium">{admin.name}</p>
                    <p className="text-xs text-gray-400">{admin.email}</p>
                  </div>
                </td>

                <td>{admin.id}</td>
                <td>{admin.role}</td>

                <td className="">
                  {admin.status === "Validated" ? (
                    <span className="text-green-600 text-sm">
                      Validated
                    </span>
                  ) : (
                    <span className="text-red-600">
                      Declined
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between mt-4 text-sm">
        <p className="text-gray-400">
          Showing {start + 1}–{Math.min(start + ITEMS_PER_PAGE, admins.length)} of {admins.length} Members
        </p>

        <div className="flex items-center gap-2">
          <button
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
            className="px-3 py-1 rounded-md border-0 disabled:opacity-40"
          >
            Prev
          </button>

          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              onClick={() => setPage(i + 1)}
              className={`flex items-center justify-center rounded-full ${page === i + 1
                  ? "bg-[#1C77F3] h-8 w-8 text-white"
                  : "bg-gray-200 h-8 w-8 text-[#1C77F3]"
                }`}
            >
              {i + 1}
            </button>
          ))}

          <button
            disabled={page === totalPages}
            onClick={() => setPage((p) => p + 1)}
            className="px-3 py-1 rounded-md border-0 disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminTable;
