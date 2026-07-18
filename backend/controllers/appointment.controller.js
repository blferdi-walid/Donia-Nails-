const Appointment = require("../models/appointment.model");
const users = require("../models/user.model");

const CreateAppointment = async (req, res) => {
  try {
    const { user, employer, phone, reason, date } = req.body;

    if (!user || !employer || !reason || !date || !phone) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const ExistUser = await users.findById(user);
    if (!ExistUser) {
      return res.status(400).json({ message: "User Not Found." });
    }

    const normalizedDate = new Date(date).toISOString().split("T")[0];
    const userAppointmentCount = await Appointment.countDocuments({
      user: ExistUser._id,
      date: normalizedDate,
    });

    if (userAppointmentCount >= 1) {
      return res.status(400).json({
        message: "You already have an appointment on this date.",
      });
    }

    const totalAppointmentsOnDate = await Appointment.countDocuments({
      date: normalizedDate,
    });

    if (totalAppointmentsOnDate >= 100) {
      return res.status(400).json({
        message: "The selected date is fully booked (100 appointments max).",
      });
    }

    const NewAppointment = await Appointment.create({
      user: ExistUser._id,
      phone,
      employer,
      reason,
      date: normalizedDate,
    });

    const populatedAppointment = await Appointment.findById(NewAppointment._id)
      .populate("employer", "name")
      .populate("user", "name email phone");

    res.status(201).json({
      message: "Appointment Created Successfully",
      appointment: populatedAppointment,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server Error", error });
  }
};

const DeleteAppointment = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedAppointment = await Appointment.findByIdAndDelete(id);
    if (!deletedAppointment) {
      return res.status(404).json({ message: "Employer not found" });
    }
    res
      .status(200)
      .json({ message: "Employer deleted successfully", deletedAppointment });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

const MyAppointmnet = async (req, res) => {
  const userId = req.body.user || req.query.user || req.params.user;
  if (!userId) {
    return res.status(400).json({ message: "User id is required" });
  }
  const userAppointments = await Appointment.find({ user: userId });
  res.status(200).json(userAppointments);
};

const ReservedDates = async (req, res) => {
  const ReservedAppointment = await Appointment.find({ user: req.date });
  res.status(201).json(ReservedAppointment);
};

const getAllAppointment = async (req, res) => {
  try {
    const appointments = await Appointment.find()
      .populate("employer", "name email specialty")
      .populate("user", "name email phone");

    res.json(appointments);
  } catch (error) {
    console.error("Error fetching appointments:", error);
    res.status(500).json({ message: "Server error" });
  }
};

const GetAppointmentByDay = async (req, res) => {
  try {
    const { date } = req.query;

    if (!date) {
      return res.status(400).json({ message: "Date is required" });
    }

    const appointments = await Appointment.find({ date });

    res.status(200).json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateItem = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const updatedAppointment = await Appointment
      .findByIdAndUpdate(id, { status }, { new: true })
      .populate("employer", "name email specialty")
      .populate("user", "name email phone");

    if (!updatedAppointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    res.status(200).json({
      message: "Appointment status updated successfully",
      appointment: updatedAppointment,
    });
  } catch (error) {
    console.error("Error updating appointment:", error);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

module.exports = {
  CreateAppointment,
  DeleteAppointment,
  MyAppointmnet,
  getAllAppointment,
  ReservedDates,
  GetAppointmentByDay,
  updateItem,
};
