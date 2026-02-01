import { IoMdMail } from "react-icons/io";

const AdminDetail = ({ admin }) => {
  if (!admin) {
    return (
      <div className="bg-white rounded-xl p-6 text-gray-400 text-sm">
        Select an admin to view details
      </div>
    );
  };

  return (
    <div className="bg-white rounded-xl px-6 py-7 shadow-lg md:shadow-none">
      {/* Avatar */}
      <div className="flex flex-col items-center text-center pb-8 border-b border-b-gray-200">
        <div className="mb-5 flex text-sm">
          <p className="text-[#33314B] pr-2">ID:</p>
          <p>{admin.id}</p>
        </div>

        <img src={admin.avatar} alt={admin.name} className="w-30 h-30 rounded-full mb-3 object-cover" />
        <h3 className="font-semibold text-lg">{admin.name}</h3>
        <p className="text-sm text-gray-400 text-light">{admin.role}</p>
        <div className="text-center bg-gray-200 rounded-full flex justify-center items-center mt-6 p-2">
          <IoMdMail className="text-[#1C77F3]" size={25} />
        </div>
      </div>

      {/* Info */}
      <div className="my-8 space-y-4 text-sm">
        <div>
          <p className="text-[#33314B] text-lg font-IBM-plex-sans font-bold">About</p>
          <p className="text-[#33314B] font-Poppins mt-5">
            Hi, I’m {admin.name}. I am part of the admin team responsible
            for managing platform operations.
          </p>
        </div>

        <div className="my-5">
          <p className="text-[#33314B] text-lg font-IBM-plex-sans font-bold">Gender</p>
          <p className="">
            {admin.gender}
          </p>
        </div>

        <div className="my-5">
          <p className="text-[#33314B] text-lg font-IBM-plex-sans font-bold">Email</p>
          <p>{admin.email}</p>
        </div>
      </div>
    </div>
  )
}

export default AdminDetail