const mongoose = require("mongoose");

const SpecialitySchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true, trim: true },
  description: { type: String }
});

module.exports = mongoose.model("Speciality", SpecialitySchema);