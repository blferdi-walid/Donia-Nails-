const mongoose = require("mongoose");

const historyAppointmentSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    appointmentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Appointment",
      required: true,
    },
    action: {
      type: String,
      required: true,
      enum: [
        "create",
        "cancel",
        "complete",
      ],
      default: "other",
    },
    description: {
      type: String,
      trim: true,
    },
    ipAddress: String,
    userAgent: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("HistoryAppointment", historyAppointmentSchema);
