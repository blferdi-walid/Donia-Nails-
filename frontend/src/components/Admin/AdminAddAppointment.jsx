import React, { useState, useEffect } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { isSameDay } from "date-fns";
import { Calendar } from "lucide-react";
import axios from "axios";

function AdminAppointment() {
  const [appointments, setAppointments] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [message, setMessage] = useState("");

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    employer: "",
    reason: "",
    date: null,
  });

  // 🧠 Fetch employers
  useEffect(() => {
    axios
      .get("http://localhost:4000/api/employers")
      .then((res) => {
        console.log("EMPLOYERS:", res.data); // ✅ add this
        setEmployees(res.data);
      })
      .catch((err) => console.error("Error fetching employers:", err));
  }, []);

  // 🧠 Fetch existing appointments
  useEffect(() => {
    axios
      .get("http://localhost:4000/api/appointments")
      .then((res) =>{
          setAppointments(res.data)
          console.log(res.data)
        })

      .catch((err) => console.error("Error fetching appointments:", err));
    }, []);

  // 🧠 Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    const { user, phone, employer, reason, date } = formData;

    if (!user || !phone || !employer || !date || !reason) {
      alert("Please fill in all fields.");
      return;
    }

    const formattedDate = date.toISOString().split("T")[0];

    if (appointments.includes(formattedDate)) {
      alert("❌ Sorry, this date is already reserved.");
      return;
    }

    try {
      await axios.post("http://localhost:4000/api/appointments", {
        user: user , 
        phone,
        employer,
        reason,
        date: formattedDate,
      });

      setMessage("✅ Appointment successfully created!");
      setFormData({
        user: "",
        phone: "",
        employer: "",
        reason: "",
        date: null,
      });
    } catch (err) {
      console.error("Error creating appointment:", err);
      setMessage("❌ Failed to create appointment.");
    }
  };

  return (
    <div id="AppointmentADD" className="bg-white w-full h-full flex justify-center items-center text-white">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-1 w- bg-white p-8 rounded-xl shadow-lg lg:w-[500px] sm:w-[350px] "
      >
        <h1 className="text-2xl text-black font-semibold mb-4 text-center">
          Appointment Page
        </h1>

        <label className="text-sm   font-medium">Full Name</label>
        <input
          type="text"
          value={formData.user}
          placeholder="Full Name ..."
          onChange={(e) =>
            setFormData({ ...formData, user: e.target.value })
          }
          className="p-2 text-sm text-black  rounded-lg bg-white border border-gray-700 focus:ring-2 focus:ring-[#465FFF] outline-none"
        />

        <label className="text-sm text-black font-medium">Phone</label>
        <input
          type="tel"
          value={formData.phone}
          placeholder="Phone Number "
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          className="p-2 text-sm text-black rounded-lg bg-white border border-gray-700 focus:ring-2 focus:ring-[#465FFF] outline-none"
        />

        <label className="text-sm text-black font-medium">Employer</label>
        <select
          value={formData.employer}
          onChange={(e) =>
            setFormData({ ...formData, employer: e.target.value })
          }
          className="w-full border text-black rounded-xl px-4 py-2 bg-white border-gray-700"
        >
          <option value="">Select Employer</option>
          {employees.map((e) => (
            <option key={e._id} value={e._id}>
              {e.fullName || e.name}
            </option>
          ))}
        </select>

        <label className="text-sm text-black font-medium">Reason</label>
        <input
          type="text"
          value={formData.reason}
          placeholder="Reason"
          onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
          className="p-2 text-sm text-black rounded-lg bg-white border border-gray-700 focus:ring-2 focus:ring-[#465FFF] outline-none"
        />

        <label className="text-sm text-black font-medium">Date</label>
        <div className="relative w-full">
          <DatePicker
            selected={formData.date}
            onChange={(date) => {
              setFormData({ ...formData, date });
              const formatted = date?.toISOString().split("T")[0];
              if (formatted && appointments.includes(formatted)) {
                setMessage("⚠️ This date is already reserved.");
              } else {
                setMessage("✅ This date is available.");
              }
            }}
            dateFormat="yyyy-MM-dd"
            placeholderText="Select a date"
            className="p-2 pl-10 text-sm rounded-lg bg-white text-black border border-gray-700 focus:ring-2 focus:ring-[#465FFF] outline-none w-full"
            filterDate={(date) =>
              !appointments.some((r) => isSameDay(date, new Date(r)))
            }
          />
          <Calendar
            size={18}
            className="absolute  text-black left-3 top-1/2 -translate-y-1/2  pointer-events-none"
          />
        </div>

        {message && (
          <p
            className={`text-sm mt-1 ${
              message.includes("⚠️") ? "text-red-400" : "text-green-400"
            }`}
          >
            {message}
          </p>
        )}

        <button
          type="submit"
          className="mt-4 bg-[#465FFF] py-2 rounded-lg hover:bg-[#2546bd] transition duration-300 text-base font-medium"
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default AdminAppointment;
