const Speciality = require("../models/speciality.model");

// Create a new speciality
const createSpeciality = async (req, res) => {
  try {
    const { name, description } = req.body;

    // Validate input
    if (!name || name.trim() === "") {
      return res.status(400).json({ message: "Speciality name is required." });
    }

    // Check for duplicate speciality
    const existing = await Speciality.findOne({ name: name.trim() });
    if (existing) {
      return res.status(409).json({ message: "Speciality already exists." });
    }

    // Create and save new speciality
    const newSpeciality = await Speciality.create({
      name: name.trim(),
      description: description?.trim() || "",
    });

    return res.status(201).json({
      message: "Speciality created successfully.",
      speciality: newSpeciality,
    });
  } catch (error) {
    console.error("Error creating speciality:", error);
    return res.status(500).json({
      message: "An unexpected server error occurred.",
      error: error.message,
    });
  }
};



// Get all specialities
const getAllSpecialities = async (req, res) => {
  try {
    const specialities = await Speciality.find();
    res.status(200).json(specialities);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

// Delete a speciality by ID
const deleteSpeciality = async (req, res) => {
  try {
    const { id } = req.params;
    const speciality = await Speciality.findByIdAndDelete(id);
    if (!speciality) {
      return res.status(404).json({ message: "Speciality not found" });
    }
    res.status(200).json({ message: "Speciality deleted", speciality });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

module.exports = {
  createSpeciality,
  getAllSpecialities,
  deleteSpeciality,
};