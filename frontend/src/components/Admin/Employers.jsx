import React, { useState, useEffect } from "react";
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUserMinus } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";

function Employers() {
  const navigate = useNavigate();
  const [employer, setEmployer] = useState([]);
  const [specialities, setpecialities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [expandedImageId, setExpandedImageId] = useState(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const listItems = ["Overview", ...specialities.map((spec) => spec.name)];

  useEffect(() => {
    axios
      .get("http://localhost:4000/api/employers")
      .then((res) => setEmployer(res.data))
      .catch((err) => console.error("Error fetching employer:", err))
      .finally(() => setLoading(false));
  }, []);

  // get spesiality
  useEffect(() => {
    axios
      .get("http://localhost:4000/api/specialities")
      .then((res) => setpecialities(res.data))
      .catch((err) => console.error("Error fetching specialities:", err))
      .finally(() => setLoading(false));
  }, []);

  const getFilteredemployer = () => {
    let filtered = employer;

    if (activeIndex === 0) {
      filtered = employer; // Overview → show all
    } else {
      const selectedSpecialty = listItems[activeIndex].toLowerCase();
      filtered = employer.filter(
        (emp) => emp.specialty?.toLowerCase() === selectedSpecialty
      );
    }

    if (searchTerm.trim()) {
      filtered = filtered.filter(
        (emp) =>
          emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          emp.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
          emp.specialty?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          emp.phone.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return filtered;
  };
  // Filter employer based on activeIndex

  const handleFilterBySpeciality = (index) => {
    setActiveIndex(index);
  };

  const handleDeleteemployer = (employerId) => {
    if (!window.confirm("Are you sure you want to delete this employer?"))
      return;
    axios
      .delete(`http://localhost:4000/api/mployers/${employerId}`)
      .then(() => {
        setEmployer(employer.filter((employer) => employer._id !== employerId));
      })
      .catch((err) => console.error("Error deleting employer:", err));
  };

  const filteredemployer = getFilteredemployer();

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
                onClick={() => handleFilterBySpeciality(index)}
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
              {filteredemployer.length} mermber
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
              <th className="px-6 py-3">Image</th>
              <th className="px-6 py-3">Name</th>
              <th className="px-6 py-3">Phone</th>
              <th className="px-6 py-3">specialty</th>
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
                  Loading employer...
                </td>
              </tr>
            ) : filteredemployer.length > 0 ? (
              filteredemployer.map((employer) => (
                <tr
                  key={employer._id}
                  className="border-b border-gray-200 hover:bg-gray-200 transition"
                >
                  <td className="px-6 py-3 relative">
                    <img
                      src={`http://localhost:4000/files/images/${employer.image}`}
                      alt={employer.name}
                      className={`cursor-pointer object-cover rounded border   ${
                        expandedImageId === employer._id
                          ? "fixed top-1/2 left-1/2  transform -translate-x-1/2 -translate-y-1/2  z-50 w-[90vw] max-w-md sm:max-w-lg md:max-w-xl h-auto max-h-[90vh] bg-white rounded-2xl border-4 border-gray-300 shadow-2xl overflow-y-auto"
                          : "w-20 h-20"
                      }`}
                      onClick={() =>
                        setExpandedImageId(
                          expandedImageId === employer._id ? null : employer._id
                        )
                      }
                    />

                    {/* Overlay background when image is expanded */}
                    {expandedImageId === employer._id && (
                      <div
                        className="fixed inset-0 bg-white opacity-50 z-40"
                        onClick={() => setExpandedImageId(null)}
                      ></div>
                    )}
                  </td>

                  <td className="px-6 py-1">
                    <div className="flex flex-col">
                      <span className="font-semibold text-[14px]">
                        Dr.{employer.name}
                      </span>
                      <span className="text-gray-500 text-[12px]">
                        {employer.email}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-3">{employer.phone}</td>
                  <td className="px-6 py-3 capitalize">{employer.specialty}</td>
                  <td className="px-6 py-3">
                    <button
                      type="button"
                      className="flex items-center gap-1 text-xl text-gray-400 hover:text-[#C70000] font-medium rounded-lg  px-4 py-2.5 transition  disabled:opacity-50"
                      onClick={() => handleDeleteemployer(employer._id)}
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
                  No employer found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Employers;
