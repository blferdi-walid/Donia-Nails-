const multer = require("multer");
const path = require("path");
const fs = require("fs");
const Employer = require("../models/empoler.model");

const dir = path.join(__dirname, "..", "upload", "images");
if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, dir);
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

const createEmployer = async (req, res) => {
  try {
    const { name, email, phone, experinceYear, description, specialty, role } =
      req.body;
    const image = req.file ? req.file.filename : null;

    const existingEmployer = await Employer.findOne({ email });
    if (existingEmployer) {
      return res.status(409).json({ message: "Employer already exists" });
    }

    if (
      !name ||
      !email ||
      !phone ||
      !experinceYear ||
      !description ||
      !specialty ||
      !role ||
      !image
    ) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newEmployer = new Employer({
      name,
      email,
      phone,
      experinceYear,
      description,
      specialty,
      role,
      image,
    });

    await newEmployer.save();

    res.status(201).json({ message: "Employer created successfully", newEmployer });
  } catch (error) {
    console.error("Server error:", error.message);
    res.status(500).json({ message: "Server error. Please try again later." });
  }
};

// get all employers

const getAllEmployers = async (req, res) => {
  try {
    const employers = await Employer.find();
    res.status(200).json(employers);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

const singleEmployer = async (req, res) => {
  try {
    const { id } = req.params;
    const employer = await Employer.findById(id);
    if (!employer) {
      return res.status(404).json({ message: "Employer not found" });
    }
    res.status(200).json(employer);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

// remove employer
const DeleteEmployer = async (req, res) => {
  try {
    const { id } = req.params;
    const employer = await Employer.findByIdAndDelete(id);
    if (!employer) {
      return res.status(404).json({ message: "Employer not found" });
    }
    res
      .status(200)
      .json({ message: "Employer deleted successfully", employer });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

module.exports = {
  createEmployer,
  getAllEmployers,
  DeleteEmployer,
  singleEmployer,
  upload,
};
