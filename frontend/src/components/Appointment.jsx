import React, { useState, useEffect } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { isSameDay } from "date-fns";
import { Calendar } from "lucide-react";
import axios from "axios";

function Appointment() {
  const [appointments, setAppointments] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [message, setMessage] = useState("");

  // Load user info from localStorage
  const storageId = localStorage.getItem("userId");
  const storageName = localStorage.getItem("name");

  const [formData, setFormData] = useState({
    userId: storageId, // send this to backend
    userName: storageName, // display only
    phone: "",
    employer: "",
    reason: "",
    date: null,
  });

  // Fetch employers
  useEffect(() => {
    axios
      .get("http://localhost:4000/api/employers")
      .then((res) => setEmployees(res.data))
      .catch((err) => console.error("Error fetching employers:", err));
  }, []);

  // Fetch existing appointments
  useEffect(() => {
    axios
      .get("http://localhost:4000/api/appointments")
      .then((res) => setAppointments(res.data))
      .catch((err) => console.error("Error fetching appointments:", err));
  }, []);

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    const { userId, phone, employer, reason, date } = formData;

    if (!userId || !phone || !employer || !reason || !date) {
      alert("Please fill in all fields.");
      return;
    }

    const formattedDate = date.toISOString().split("T")[0];

    // Check if the same date is reserved by max appointments per day (optional)
    const appointmentsOnDateAndUser = appointments.filter(
      (a) =>
        new Date(a.date).toISOString().split("T")[0] === formattedDate &&
        a.user?._id === userId
    );
    const maxAppointmentsPerDay = 100;
    const appointmentsOnDate = appointments.filter(
      (a) => new Date(a.date).toISOString().split("T")[0] === formattedDate
    );

    if (
      appointmentsOnDate.length >= maxAppointmentsPerDay &&
      appointmentsOnDateAndUser.length === 0
    ) {
      alert(
        " Maximum appointments reached for this date. Please select another date."
      );
      return;
    }

    const ListUsers = await axios.get("http://localhost:4000/api/users");
    const userExists = ListUsers.data.find((user) => user._id === userId);
    if (!userExists) {
      alert(" User not found. Please log in again.");
      return;
    }

    try {
      await axios.post("http://localhost:4000/api/appointments", {
        user: userId,
        phone,
        employer,
        reason,
        date: formattedDate,
      });

      setMessage("✅ Appointment successfully created!");
      setFormData({
        ...formData,
        phone: "",
        employer: "",
        reason: "",
        date: null,
      });

      // Refresh appointments list
      const updated = await axios.get("http://localhost:4000/api/appointments");
      setAppointments(updated.data);
    } catch (err) {
      console.error("Error creating appointment:", err);
      if (err.response && err.response.data && err.response.data.message) {
        setMessage(`❌ ${err.response.data.message}`);
      } else {
        setMessage("❌ Failed to create appointment.");
      }
    }
  };

  return (
    <div className="bg-white w-full h-[calc(100%-50px)] flex justify-center items-center relative top-[60px] text-black ">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-3 bg-white p-8 rounded-xl  border border-gray-500   w-full max-w-md"
      >
        <h1 className="text-2xl font-semibold mb-4 text-center">
          Appointment Page
        </h1>

        {/* Full Name */}
        <input
          type="text"
          placeholder="Full Name"
          value={formData.userName}
          readOnly
          className="p-2 text-sm rounded-lg bg-gray-100  border border-gray-500 focus:ring-2 focus:ring-gray-300 outline-none"
        />

        {/* Phone */}
        <input
          type="tel"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          className="p-2 text-sm rounded-lg bg-gray-100  border border-gray-500 focus:ring-2 focus:ring-gray-300 outline-none"
        />

        {/* Employer */}
        <select
          value={formData.employer}
          onChange={(e) =>
            setFormData({ ...formData, employer: e.target.value })
          }
          className="p-2 text-sm rounded-lg bg-gray-100  border border-gray-500 focus:ring-2 focus:ring-gray-300 outline-none"
        >
          <option value="" className="focus:ring-gray-300">
            Select Employer
          </option>
          {employees.map((e) => (
            <option key={e._id} value={e._id}>
              {e.fullName || e.name}
            </option>
          ))}
        </select>

        {/* Reason */}
        <input
          type="text"
          placeholder="Reason"
          value={formData.reason}
          onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
          className="p-2 text-sm rounded-lg bg-gray-100  border border-gray-500 focus:ring-2 focus:ring-gray-300 outline-none"
        />

        {/* Date */}
        <div className="relative w-full">
          <DatePicker
            selected={formData.date}
            onChange={(date) => setFormData({ ...formData, date })}
            dateFormat="yyyy-MM-dd"
            placeholderText="Select a date"
            className="p-2 pl-10 text-sm rounded-lg bg-gray-100  text-black border border-gray-500 focus:ring-2 focus:ring-gray-300 outline-none w-full"
            filterDate={(date) =>
              !appointments.some((r) => isSameDay(date, new Date(r.date)))
            }
          />
          <Calendar
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-black pointer-events-none"
          />
        </div>

        {/* Message */}
        {message && (
          <p
            className={`text-sm mt-1 ${
              message.includes("❌") ? "text-red-400" : "text-green-400"
            }`}
          >
            {message}
          </p>
        )}

        {/* Submit */}
        <button
          type="submit"
          className="mt-4 bg-[#14829B] py-2 rounded-lg hover:bg-[#2546bd] transition duration-300 text-white font-medium"
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default Appointment;
