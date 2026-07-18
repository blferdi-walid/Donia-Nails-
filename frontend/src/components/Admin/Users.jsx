import { useState, useEffect } from "react";
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUserMinus } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";

function Users() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
    const [expandedImageId, setExpandedImageId] = useState(null);
  
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const listItems = ["OverView", "Admin", "Manager", "Users"];

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    axios
      .get("http://localhost:4000/api/users")
      .then((res) => setUsers(res.data))
      .catch((err) => console.error("Error fetching users:", err))
      .finally(() => setLoading(false));
  }, []);

  // Filter users based on activeIndex
  const getFilteredUsers = () => {
    const role = listItems[activeIndex].toLowerCase();
    let filtered = users;

    if (role === "admin") {
      filtered = users.filter((user) => user.role.toLowerCase() === "admin");
    } else if (role === "manager") {
      filtered = users.filter((user) => user.role.toLowerCase() === "manager");
    } else if (role === "user") {
      filtered = users.filter((user) => user.role.toLowerCase() === "user");
    }

    // You can safely apply search filtering here
    if (searchTerm.trim() !== "") {
      filtered = filtered.filter(
        (user) =>
          user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.phone.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return filtered;
  };

  const handleFilterByRole = (index) => {
    setActiveIndex(index);
  };

  const handleDeleteUser = (userId) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    axios
      .delete(`http://localhost:4000/api/users/${userId}`)
      .then(() => {
        setUsers(users.filter((user) => user._id !== userId));
      })
      .catch((err) => console.error("Error deleting user:", err));
  };

  const filteredUsers = getFilteredUsers();

  return (
    <div className=" overflow-x-auto w-full bg-white px-5">
      <header className="flex items-center flex-row-reverse pt-6 px-6 bg-white">
        <ul className="flex items-center gap-1 text-gray-600">
          {listItems.map((item, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={index}
                className={`
            py-2 px-4 text-[12px] rounded-lg transition duration-300
            ${isActive ? "bg-gray-300 text-black" : "hover:bg-gray-300 hover:text-black"}
          `}
                onClick={() => handleFilterByRole(index)}
              >
                {item}
              </button>
            );
          })}
        </ul>
      </header>

      <div>
        <div className="flex justify-between items-center ">
          <div className="flex flex-col items-start pb-6 px-2 bg-white">
            <h6 className="text-[12px]">Manage members access</h6>
            <h2 className="text-4xl font-bold"> Members</h2>
          </div>
          <div>
            <span className="text-[14px] text-gray-500 mr-5 ">
              {" "}
              {filteredUsers.length} mermber
            </span>
            <input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              type="text"
              placeholder="Search members..."
              className=" border text-sm mr-4 border-gray-300 px-2 py-2 w-[250px] rounded-lg focus:ring-2 focus:ring-gray-100 focus:outline-none m-6transition duration-300  placeholder-gray-400"
            />

            <button
              onClick={() => navigate("/admin/Add-Employee")}
              className="bg-[#465FFF] txet-black px-4 py-2 text-sm rounded-sm text-white"
            >
              + Add Member
            </button>
          </div>
        </div>

        <table className="w-full text-sm text-left">
          <thead className="text-gray-500 uppercase text-xs">
            <tr className="border-b border-gray-200 border-t">
              <th className="px-6 py-3">QrCode</th>
              <th className="px-6 py-3">Name</th>
              <th className="px-6 py-3">Phone</th>
              <th className="px-6 py-3">Role</th>
              <th className="px-6 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td
                  colSpan="5"
                  className="text-center py-6 text-gray-400 font-light"
                >
                  Loading users...
                </td>
              </tr>
            ) : filteredUsers.length > 0 ? (
              filteredUsers.map((user) => (
                <tr
                  key={user._id}
                  className="border-b border-gray-200 hover:bg-gray-200 transition"
                >
                                  <td className="px-6 py-3 relative">
                    <img
                      src={user.qrcode}
                      alt={user.name}
                      className={`cursor-pointer object-cover rounded border   ${
                        expandedImageId === user._id
                          ? "fixed top-1/2 left-1/2  transform -translate-x-1/2 -translate-y-1/2  z-50 w-[90vw] max-w-md sm:max-w-lg md:max-w-xl h-auto max-h-[90vh] bg-white rounded-2xl border-4 border-gray-300 shadow-2xl overflow-y-auto"
                          : "w-10 h-10"
                      }`}
                      onClick={() =>
                        setExpandedImageId(
                          expandedImageId === user._id ? null : user._id
                        )
                      }
                    />

                    {/* Overlay background when image is expanded */}
                    {expandedImageId === user._id && (
                      <div
                        className="fixed inset-0 bg-white opacity-50 z-40"
                        onClick={() => setExpandedImageId(null)}
                      ></div>
                    )}
                  </td>

                  <td className="px-6 py-1">
                    <div className="flex flex-col">
                      <span className="font-semibold text-[14px]">
                        {user.name}
                      </span>
                      <span className="text-gray-500 text-[12px]">
                        {user.email}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-3">{user.phone}</td>
                  <td className="px-6 py-3 capitalize">{user.role}</td>
                  <td className="px-6 py-3">
                    <button
                      type="button"
                      className="flex items-center gap-1 text-xl text-gray-400 hover:text-[#C70000] font-medium rounded-lg  px-4 py-2.5 transition disabled:opacity-50"
                      onClick={() => handleDeleteUser(user._id)}
                    >
                      {/* <Trash2 size={16} /> */}
                      <FontAwesomeIcon icon={faUserMinus} />{" "}
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="5"
                  className="text-center py-6 text-gray-400 font-light"
                >
                  No users found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Users;
