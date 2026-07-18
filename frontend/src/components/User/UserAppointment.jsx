import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Trash2 } from "lucide-react";

import axios from "axios";

function UserAppointment() {
  const navigate = useNavigate();
  const [employer, setEmployer] = useState([]);
  const [Appointment, setAppointments] = useState([]);
  const [activeRowId, setActiveRowId] = useState(null);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const listItems = ["Overview", ...employer.map((spec) => spec.name)];

  useEffect(() => {
    axios
      .get("http://localhost:4000/api/employers")
      .then((res) => setEmployer(res.data))
      .catch((err) => console.error("Error fetching employer:", err));
  }, []);

  const storageId = localStorage.getItem("userId");

  useEffect(() => {
    axios.get("http://localhost:4000/api/appointments").then((res) => {
      const filtered = res.data.filter((item) => item.user._id === storageId);

      setAppointments(filtered);
    });
  }, []);
  // 🧩 Fetch appointments
  // useEffect(() => {
  //   axios
  //     .get("http://localhost:4000/api/appointments")
  //     .then((res) => {
  //       const sortedAppointments = res.data.sort(
  //         (a, b) => new Date(b.date) - new Date(a.date)
  //       );
  //       setAppointments(sortedAppointments);
  //     })
  //     .catch((err) => console.error("Error fetching appointments:", err));
  // }, []);

  const getFilteredAppointments = () => {
    let filtered = Appointment;

    // Filter by employer
    if (activeIndex > 0) {
      const selectedEmployer = listItems[activeIndex];
      filtered = filtered.filter(
        (app) =>
          app.employer?.name?.toLowerCase() === selectedEmployer.toLowerCase()
      );
    }

    // Filter by search term
    if (searchTerm.trim()) {
      const search = searchTerm.toLowerCase();

      filtered = filtered.filter((app) => {
        const appDate = new Date(app.date);
        const formattedDate = appDate.toISOString().split("T")[0];
        // → "2025-12-12"

        return (
          app.user?.name?.toLowerCase().includes(search) ||
          app.employer?.name?.toLowerCase().includes(search) ||
          app.phone?.toLowerCase().includes(search) ||
          app.reason?.toLowerCase().includes(search) ||
          formattedDate.includes(search)
        );
      });
    }

    // Filter by date range
    if (startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);
      filtered = filtered.filter((app) => {
        if (!app.date) return false;
        const appDate = new Date(app.date);
        return appDate >= start && appDate <= end;
      });
    } else if (startDate && !endDate) {
      const start = new Date(startDate);
      filtered = filtered.filter((app) => new Date(app.date) >= start);
    } else if (!startDate && endDate) {
      const end = new Date(endDate);
      filtered = filtered.filter((app) => new Date(app.date) <= end);
    }

    return filtered;
  };

  const filteredAppointments = getFilteredAppointments();

  const handleFilterBySpeciality = (index) => {
    setActiveIndex(index);
  };

  // ✅ Quick Date Filters
  const setQuickFilter = (type) => {
    const today = new Date();
    if (type === "today") {
      const date = today.toISOString().split("T")[0];
      setStartDate(date);
      setEndDate(date);
    } else if (type === "week") {
      const start = new Date(today);
      start.setDate(today.getDate() - today.getDay());
      const end = new Date(start);
      end.setDate(start.getDate() + 6);
      setStartDate(start.toISOString().split("T")[0]);
      setEndDate(end.toISOString().split("T")[0]);
    } else if (type === "month") {
      const start = new Date(today.getFullYear(), today.getMonth(), 1);
      const end = new Date(today.getFullYear(), today.getMonth() + 1, 0);
      setStartDate(start.toISOString().split("T")[0]);
      setEndDate(end.toISOString().split("T")[0]);
    } else {
      setStartDate("");
      setEndDate("");
    }
  };

  const handleDelete = async (id) => {
    try {
      const confirmed = confirm("Do you want to delete the appointment?");
      if (!confirmed) return;

      await axios.delete(`http://localhost:4000/api/appointments/${id}`);
      alert("✅ Appointment deleted!");
    } catch (err) {
      console.error(err.response?.data || err);
      alert("❌ Failed to delete appointment.");
    }
  };

  return (
    <div className="overflow-auto w-full bg-white px-5 pb-10">
      {/* HEADER */}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-4 px-4 mb-2 bg-white border-b border-gray-200">
        <div className="flex flex-col justify-center items-start">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">
            Appointments
          </h2>
        </div>

        {/* Filter Buttons for Desktop */}

        {/* Dropdown for Mobile */}
        <div className="sm:hidden w-40 mt-2">
          <select
            value={activeIndex}
            onChange={(e) => handleFilterBySpeciality(Number(e.target.value))}
            className="w-full border border-gray-300 text-sm px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-200"
          >
            {listItems.map((item, index) => (
              <option key={index} value={index}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </header>

      {/* DATE FILTERS */}
      <div className="flex flex-wrap items-center gap-2 mt-3 mb-4">
        <input
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          className="border border-gray-300 px-2 py-1 rounded-md text-sm"
        />
        <span className="text-gray-600">to</span>
        <input
          type="date"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
          min={startDate}
          className="border border-gray-300 px-2 py-1 rounded-md text-sm"
        />

        {(startDate || endDate) && (
          <button
            onClick={() => {
              setStartDate("");
              setEndDate("");
            }}
            className="px-2 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded"
          >
            Clear
          </button>
        )}

        {/* Quick Date Range Buttons */}
        <div className="flex flex-wrap gap-2 ml-2">
          <button
            onClick={() => setQuickFilter("today")}
            className="text-xs px-2 py-1 border border-gray-300 rounded hover:bg-gray-100"
          >
            Today
          </button>
          <button
            onClick={() => setQuickFilter("week")}
            className="text-xs px-2 py-1 border border-gray-300 rounded hover:bg-gray-100"
          >
            This Week
          </button>
          <button
            onClick={() => setQuickFilter("month")}
            className="text-xs px-2 py-1 border border-gray-300 rounded hover:bg-gray-100"
          >
            This Month
          </button>
        </div>
      </div>

      {/* SEARCH & ADD BUTTON */}
      <div className="flex flex-wrap items-center justify-between mb-4">
        <span className="text-[14px] text-gray-500">
          {filteredAppointments.length} appointment
          {filteredAppointments.length !== 1 ? "s" : ""}
        </span>
        <div className="flex flex-wrap gap-2">
          <input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            type="text"
            placeholder="Search..."
            className="border text-sm border-gray-300 px-3 py-2 rounded-lg focus:ring-2 focus:ring-gray-100 focus:outline-none"
          />
          <button
            onClick={() => navigate("/user/add-appointment")}
            className="bg-[#465FFF] text-white px-4 py-2 text-sm rounded"
          >
            + Add Appointment
          </button>
        </div>
      </div>

      {/* TABLE VIEW */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-white text-gray-700 border-b">
              <th className="px-4 py-2">#</th>
              <th className="px-4 py-2">Patient</th>
              <th className="px-4 py-2">Date</th>
              <th className="px-4 py-2">Employee</th>
              <th className="px-4 py-2">Status</th>
              <th className="px-4 py-2 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredAppointments.length === 0 ? (
              <tr>
                <td
                  colSpan="6"
                  className="text-center py-6 text-gray-400 bg-white"
                >
                  No appointments found
                </td>
              </tr>
            ) : (
              filteredAppointments.map((app, idx) => {
                const isActive = app._id === activeRowId;
                return (
                  <tr
                    key={app._id}
                    onClick={() => setActiveRowId(app._id)}
                    className={`cursor-pointer transition duration-200 ${
                      isActive
                        ? "bg-blue-50 border-l-4 border-blue-400"
                        : "hover:bg-gray-50"
                    }`}
                  >
                    <td className="px-4 py-2">{idx + 1}</td>
                    <td className="px-4 py-2">
                      <div> {app.user?.name || app.user}</div>
                      <div className="text-xs text-gray-500">{app.phone}</div>
                    </td>
                    <td className="px-4 py-2">
                      {app.date
                        ? new Date(app.date).toLocaleDateString()
                        : "N/A"}
                    </td>
                    <td className="px-4 py-2">Dr. {app.employer?.name}</td>
                    <td className="px-4 py-2">
                      <span
                        className={`px-2 py-1 rounded text-xs ${
                          app.status === "confirmed"
                            ? "bg-green-100 text-green-800"
                            : app.status === "pending"
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-gray-100 text-gray-800"
                        }`}
                      >
                        {app.status || "Pending"}
                      </span>
                    </td>
                    <td className="px-4 py-2 text-center flex justify-center items-center">
                      <button
                        onClick={() => {
                          handleDelete(app._id);
                        }}
                        className="px-6 py-1 border transition-all duration-300 border-gray-300 rounded-sm hover:border-red-600 hover:text-red-600"
                      >
                        <Trash2 />
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* CARD VIEW FOR MOBILE */}
      <div className="md:hidden space-y-4 mt-4">
        {filteredAppointments.length === 0 ? (
          <div className="text-center text-gray-400 py-6">
            No appointments found
          </div>
        ) : (
          filteredAppointments.map((app, idx) => (
            <div
              key={app._id ?? app.user?._id ?? `appt-${idx}`}
              className="bg-white shadow border border-gray-200 rounded-lg p-4"
            >
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-semibold text-gray-800">
                  {idx + 1}. {app.user?.name}
                </h3>
                <span
                  className={`px-2 py-1 rounded text-xs ${
                    app.status === "confirmed"
                      ? "bg-green-100 text-green-800"
                      : app.status === "pending"
                        ? "bg-yellow-100 text-yellow-800"
                        : "bg-gray-100 text-gray-800"
                  }`}
                >
                  {app.status || "Pending"}
                </span>
              </div>

              <p className="text-sm text-gray-600 mb-1">
                📞 <strong>{app.user?.phone}</strong>
              </p>
              <p className="text-sm text-gray-600 mb-1">
                🗓 {app.date ? new Date(app.date).toLocaleDateString() : "N/A"}
              </p>
              <p className="text-sm text-gray-600 mb-2">
                👨‍⚕️ Dr. {app.employer?.name || "N/A"}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default UserAppointment;
