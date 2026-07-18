import React, { useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";

function AddEmployee() {
  const [step, setStep] = useState(1);
  const [specialty, setSpecialty] = useState([]);
  const [roles, setRoles] = useState([]);
  const [coverPreview, setCoverPreview] = useState(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    role: "",
    specialty: "",
    experinceYear: "",
    image: "",
    description: "",
  });

  useEffect(() => {
    const fetchspecialities = async () => {
      try {
        const { data } = await axios.get(
          "http://localhost:4000/api/specialities"
        );
        setSpecialty(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchspecialities();
  }, []);

  useEffect(() => {
    const fetchRoles = async () => {
      try {
        const { data } = await axios.get("http://localhost:4000/api/roles");
        setRoles(Array.isArray(data) ? data : data.roles);
      } catch (err) {
        console.error("Error fetching roles:", err);
      }
    };
    fetchRoles();
  }, []);

  const handleCoverChange = (e) => {
    const file = e.target.files?.[0];
    setForm((prev) => ({ ...prev, image: file }));
    setCoverPreview(file ? URL.createObjectURL(file) : null);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    // prepare form data for file upload
    const data = new FormData();
    Object.keys(form).forEach((key) => {
      data.append(key, form[key]);
    });

    await axios.post("http://localhost:4000/api/employers", data, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    toast.success("Employee added successfully!");

    setForm({
      name: "",
      email: "",
      phone: "",
      role: "",
      specialty: "",
      experinceYear: "",
      image: "",
      description: "",
    });
    setStep(1);
    setCoverPreview(null);

  } catch (error) {
    if (error.response) {
      const message =
        error.response.data?.message ||
        error.response.data?.error ||
        `Error ${error.response.status}: ${error.response.statusText}`;
      toast.error(message);
      console.error("Backend error:", message, error.response.data);
    } else if (error.request) {
      toast.error("No response from the server. Please check your backend.");
    } else {
      toast.error("Unexpected error occurred.");
    }
  }
};

  return (
    <div className="h-full flex items-center justify-center bg-gray-50">
      <ToastContainer position="top-right" />
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-3xl bg-white shadow-lg rounded-2xl p-8"
      >
        <h1 className="text-2xl font-bold text-center text-[#465FFF] mb-6">
          Add Employee – Step {step} of 4
        </h1>

        {/* --- Step 1 --- */}
        {step === 1 && (
          <div className="space-y-4">
            <div className="flex justify-center   flex-col">
              <label
                htmlFor="name"
                  className="block mb-2 text-sm text-cebter font-medium text-gray-900 dark:text-white"
              >
                Full Name :
              </label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Name"
                className="flex-1 border rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#465FFF] focus:outline-none"
              />
            </div>
            <div className="flex  justify-center  flex-col ">
              <label
                htmlFor="name"
                  className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
              >
                E-mail :
              </label>

              <input
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Email"
                className="flex-1 border rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#465FFF] focus:outline-none"
              />
            </div>
            <div className="flex  justify-center  flex-col">
              <label
                htmlFor="phone"
                className=" text-right font-medium text-gray-700 flex items-start"
              >
                Phone Number :
              </label>
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Phone"
                className="flex-1 border rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#465FFF] focus:outline-none"
              />
            </div>
          </div>
        )}

        {/* --- Step 2 --- */}
        {step === 2 && (
          <div className="space-y-4">
            <select
              name="role"
              value={form.role}
              onChange={handleChange}
              className="w-full border rounded-xl px-4 py-2"
            >
              <option value="">Select Role</option>
              {roles.map((r) => (
                <option key={r._id} value={r._id}>
                  {r.name}
                </option>
              ))}
            </select>

            <select
              name="specialty"
              value={form.specialty}
              onChange={handleChange}
              className="w-full border rounded-xl px-4 py-2"
            >
              <option value="">Select Specialty</option>
              {specialty.map((spec) => (
                <option key={spec._id} value={spec.name}>
                  {spec.name}
                </option>
              ))}
            </select>

            <input
              name="experinceYear"
              value={form.experinceYear}
              onChange={handleChange}
              type="number"
              min="0"
              placeholder="Experience Year"
              className="w-full border rounded-xl px-4 py-2 focus:ring-2 focus:ring-[#465FFF]"
            />
          </div>
        )}

        {/* --- Step 3 --- */}
        {step === 3 && (
          <div className="flex flex-col items-center space-y-4">
            <label className="cursor-pointer w-64 p-3 bg-[#465FFF] text-white text-center rounded-lg">
              {form.image ? "Uploaded ✅" : "Upload Image"}
              <input
                type="file"
                accept="image/*"
                onChange={handleCoverChange}
                className="hidden"
              />
            </label>
            {coverPreview && (
              <div className="flex flex-col items-center">
                <img
                  src={coverPreview}
                  alt="preview"
                  className="w-32 h-32 rounded-lg border object-cover"
                />
                <button
                  type="button"
                  onClick={() => {
                    setForm((prev) => ({ ...prev, image: null }));
                    setCoverPreview(null);
                  }}
                  className="mt-2 text-red-500 text-sm font-semibold"
                >
                  Remove
                </button>
              </div>
            )}
          </div>
        )}

        {/* --- Step 4 --- */}
        {step === 4 && (
          <div className="space-y-4">
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows="4"
              placeholder="Description"
              className="w-full border rounded-xl px-4 py-2 focus:ring-2 focus:ring-[#465FFF]"
            />
          </div>
        )}

        {/* --- Navigation Buttons --- */}
        <div className="flex justify-between mt-8">
          {step > 1 ? (
            <button
              type="button"
              onClick={handleBack}
              className="px-6 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
            >
              Back
            </button>
          ) : (
            <div></div>
          )}

          {step < 4 ? (
            <button
              type="button"
              onClick={handleNext}
              className="px-6 py-2 bg-[#465FFF] text-white rounded-lg hover:bg-[#2f49d6]"
            >
              Next
            </button>
          ) : (
            <button
              type="submit"
              className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
            >
              Submit
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default AddEmployee;
