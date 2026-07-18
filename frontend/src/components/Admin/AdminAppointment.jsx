import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Trash2 } from "lucide-react";
import axios from "axios";

function AdminAppointment() {
  const navigate = useNavigate();
  const [employer, setEmployer] = useState([]);
  const [appointments, setAppointments] = useState([]);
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

  // Fetch appointments
  useEffect(() => {
    axios
      .get("http://localhost:4000/api/appointments")
      .then((res) => {
        const sortedAppointments = res.data.sort(
          (a, b) => new Date(b.date) - new Date(a.date)
        );
        setAppointments(sortedAppointments);
      })
      .catch((err) => console.error("Error fetching appointments:", err));
  }, []);

  // Detect duplicate appointment ids (debug)
  useEffect(() => {
    const ids = appointments.map((a) => String(a._id ?? a.user?._id ?? ""));
    const dup = ids.filter((id, i) => id && ids.indexOf(id) !== i);
    if (dup.length) console.warn("Duplicate appointment ids:", [...new Set(dup)]);
  }, [appointments]);

  const getFilteredAppointments = () => {
    let filtered = appointments;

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
        const appDateStr = app.date
          ? new Date(app.date).toISOString().split("T")[0]
          : "";
        return (
          (app.user?.name || "").toLowerCase().includes(search) ||
          (app.employer?.name || "").toLowerCase().includes(search) ||
          (app.phone || "").toLowerCase().includes(search) ||
          (app.reason || "").toLowerCase().includes(search) ||
          appDateStr.includes(search)
        );
      });
    }

    // Filter by date range (compare YYYY-MM-DD strings to avoid timezone issues)
    if (startDate || endDate) {
      const s = startDate || "0000-01-01";
      const e = endDate || "9999-12-31";
      filtered = filtered.filter((app) => {
        if (!app.date) return false;
        const appDateStr = new Date(app.date).toISOString().split("T")[0];
        return appDateStr >= s && appDateStr <= e;
      });
    }

    return filtered;
  };

  const filteredAppointments = getFilteredAppointments();

  const handleFilterBySpeciality = (index) => {
    setActiveIndex(index);
  };

const handleConfirm = async (id, currentStatus) => {
    try {
      const newStatus = currentStatus === "confirmed" ? "pending" : "confirmed";
      await axios.put( `http://localhost:4000/api/appointments/${id}`,
        { status: newStatus }
      );

      // Update appointment in local state
      setAppointments((prev) =>
        prev.map((app) => (app._id === id ? { ...app, status: newStatus } : app))
      );
      const appointmentObj = appointments.find((app) => app._id === id);
      if (!appointmentObj) {
        console.warn("Appointment not found locally");
        return alert("Appointment not found");
      }

      const userId = appointmentObj.user && typeof appointmentObj.user === "object"
          ? appointmentObj.user._id
          : appointmentObj.user;

      if (!userId) {
        return alert("User ID not found for this appointment");
      }

      const increment = newStatus === "confirmed" ? 1 : -1;
      
      await axios.put(
        `http://localhost:4000/api/users/${userId}/increment`,
        { increment }
      );
    } catch (err) {
      console.error("Error updating appointment:", err.response?.data || err);
      alert("Failed to update appointment");
    }
  };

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

      // remove from UI
      setAppointments((prev) => prev.filter((a) => a._id !== id));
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
        <ul className="hidden sm:flex flex-wrap justify-end gap-2 text-gray-700">
          {listItems.map((item, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={index}
                onClick={() => handleFilterBySpeciality(index)}
                className={`py-2 px-3 text-xs sm:text-sm rounded-md transition duration-200 ${
                  isActive
                    ? "bg-gray-300 text-black"
                    : "bg-gray-100 hover:bg-gray-300 hover:text-black"
                }`}
              >
                {item}
              </button>
            );
          })}
        </ul>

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
            onClick={() => navigate("/admin/add-appointment")}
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
                // ensure unique key and define isActive
                const keyId = app._id ? `${app._id}-${idx}` : `no-id-${idx}`;
                const isActive = app._id === activeRowId;

                return (
                  <tr
                    key={keyId}
                    onClick={() => setActiveRowId(app._id)}
                    className={`cursor-pointer transition duration-200 ${isActive ? "bg-blue-50 border-l-4 border-blue-400" : "hover:bg-gray-50"}`}
                  >
                    <td className="px-4 py-2">{idx + 1}</td>
                    <td className="px-4 py-2">
                      <div>{app.user?.name || app.user}</div>
                      <div className="text-xs text-gray-500">{app.phone}</div>
                    </td>
                    <td className="px-4 py-2">
                      {app.date ? new Date(app.date).toLocaleDateString() : "N/A"}
                    </td>
                    <td className="px-4 py-2">Dr. {app.employer?.name}</td>
                    <td className="px-4 py-2">
                      <span
                        className={`px-2 py-1 rounded text-xs ${app.status === "confirmed" ? "bg-green-100 text-green-800" : app.status === "pending" ? "bg-yellow-100 text-yellow-800" : "bg-gray-100 text-gray-800"}`}
                      >
                        {app.status || "Pending"}
                      </span>
                    </td>
                    <td className="px-4 py-2 text-center flex justify-center items-center">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleConfirm(app._id, app.status);
                        }}
                        className={`px-3 py-2 mr-2 rounded text-white text-xs ${app.status === "confirmed" ? "bg-yellow-500 hover:bg-yellow-600" : "bg-green-500 hover:bg-green-600"}`}
                      >
                        {app.status === "confirmed" ? "Mark Pending" : "Confirm"}
                      </button>
                      <button
                        onClick={() => handleDelete(app._id)}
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
          <div className="text-center text-gray-400 py-6">No appointments found</div>
        ) : (
          filteredAppointments.map((app, idx) => (
            <div
              key={app._id ? `${app._id}-${idx}` : `no-id-${idx}`}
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
                📞 <strong>{app.phone || app.user?.phone}</strong>
              </p>
              <p className="text-sm text-gray-600 mb-1">
                🗓 {app.date ? new Date(app.date).toLocaleDateString() : "N/A"}
              </p>
              <p className="text-sm text-gray-600 mb-2">
                👨‍⚕️ Dr. {app.employer?.name || "N/A"}
              </p>

              <button
                onClick={() => handleConfirm(app._id, app.status)}
                className={`w-full py-2 mt-2 rounded text-white text-sm font-medium ${
                  app.status === "confirmed"
                    ? "bg-yellow-500 hover:bg-yellow-600"
                    : "bg-green-500 hover:bg-green-600"
                }`}
              >
                {app.status === "confirmed" ? "Mark Pending" : "Confirm"}
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default AdminAppointment;