const appointment = require("../models/appointment.model");
const User = require('../models/user.model')

const getAllHistoryAppointment = async (req, res) => {
  try {
    const allAppointments = await appointment.find()
    res.status(200).json({
      message: "All confirmed appointments",
      data: allAppointments,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error while fetching appointments",
      error: error.message,
    });
  }
};
const getHistoryByUserId = async (req, res) => {
  try {
    const id = req.params.id
    if (!id) return res.status(400).json({ message: "User ID is required" });

    const userHistory = await appointment.find({ user: id }).populate("user", "name email");


    if (!userHistory.length) {
      return res.status(404).json({ message: "No appointment history found" });
    }

    res.status(200).json({ appointments: userHistory });
  } catch (error) {
    res.status(500).json({ message: "Error fetching history", error: error.message });
  }
};

module.exports = {
  getHistoryByUserId,getAllHistoryAppointment
}

