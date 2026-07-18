import axios from "axios";
import React, { useEffect, useState } from "react";

function UserSettings() {
  const [user, Setuser] = useState("");

  const [formInfo, SetFormInfo] = useState({
    name: "",
    email: "",
    phone: "",
  });
  const userId = localStorage.getItem("userId");

 useEffect(() => {
  const fetchUsers = async () => {
    try {
      const res = await axios.get(`http://localhost:4000/api/users/${userId}`);
      Setuser(res.data);
    } catch (err) {
      console.error("Error fetching users:", err);
    }
  };

  fetchUsers();
}, []);


const handelUpdate = async () => {
    try {
      await axios.put(`http://localhost:4000/api/users/${userId}`,{formInfo});
    } catch (err) {
      console.error("Error fetching users:", err);
    }
  
}

  return (
    <div className="w-full min-h-screen bg-gray-100 flex justify-center items-start md:flex-row flex-col px-4 py-6 gap-6">
      {/* Profile Card */}
      <div className="relative w-full max-w-md bg-white rounded-xl shadow-lg overflow-hidden">
        {/* Background Image */}
        <div className="w-full h-48 relative">
          <img
            src=""
            alt="Background"
            className="w-full h-full object-cover"
          />
          <img
            src=""
            alt="Profile"
            className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 w-24 h-24 rounded-full border-4 border-white object-cover"
          />
        </div>

        {/* Card Content */}
        <div className="mt-16 p-6 text-center">
          <h2 className="text-xl font-bold text-gray-800 mb-2">John Doe</h2>
          <p className="text-gray-600 text-sm mb-4">Software Engineer</p>
          <div className="flex justify-center gap-4">
            <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition">
              Follow
            </button>
            <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition">
              Message
            </button>
          </div>
        </div>
      </div>

      {/* Info Section */}
      <form className="w-full h-full max-w-md bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          User Information
        </h3>
        <div className="flex flex-col gap-2">
          <div className="flex flex-col text-sm space-y-3">
            <span className="font-semibold  text-md text-black">Name:</span>
            <input className="border border-gray-300 px-4 py-1 outline-gray-300 rounded-sm text-sm" />
          </div>
          <div className="flex flex-col  text-sm space-y-3">
            <span className="font-semibold text-black focus:">Email:</span>
            <input className="border border-gray-300 px-4 py-1 outline-gray-300 rounded-sm text-sm" />
          </div>
          <div className="flex flex-col  text-sm space-y-3">
            <span className="font-semibold  text-black">Phone:</span>
            <input className="border border-gray-300 px-4 py-1 outline-gray-300 rounded-sm text-sm" />
          </div>
          <div className="flex mt-5 flex-wrap justify-center items-center gap-3 text-gray-600 text-sm">
            <button onClick={()=>{handelUpdate()}} className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition flex items-center justify-center">
              Update
            </button>
            <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition flex items-center justify-center">
              Change Password
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
export default UserSettings;
