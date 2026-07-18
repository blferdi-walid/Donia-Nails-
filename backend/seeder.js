const mongoose = require("mongoose");
const Appointment = require("./models/appointment.model");
const User = require("./models/user.model");
require("dotenv").config();

const createAppointments = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URL);
    console.log("✅ Connected to MongoDB");

    // Get all users with role "user" (patients)
    const patients = await User.find({ role: "user" }).limit(100);
    
    if (patients.length === 0) {
      console.log("❌ No users found. Please run seedUsers.js first!");
      mongoose.connection.close();
      return;
    }

    console.log(`📊 Found ${patients.length} patients in database`);

    // Replace with an actual employer/doctor ID from your database
    const employerId = "68f62817daf8ba733da2e0a2"; // Dr. Dounia
    
    // Set the same date for all appointments (today at midnight UTC)
    const today = new Date();
    today.setUTCHours(0, 0, 0, 0); // Midnight UTC - saves as YYYY-MM-DD

    const appointments = [];
    const statuses = ["pending", "confirmed", "cancelled"]; // Valid statuses only
    const reasons = [
      "Consultation générale",
      "Contrôle de routine",
      "Problème de santé",
      "Suivi médical",
      "Examen dermatologique",
      "Certificat médical",
      "Vaccination",
      "Analyse médicale"
    ];

    for (let i = 0; i < patients.length; i++) {
      appointments.push({
        user: patients[i]._id,              // Required: patient ID
        employer: employerId,               // Required: doctor/employer ID
        phone: patients[i].phone,           // Required: use patient's phone
        date: new Date(today),              // All same date at midnight UTC
        status: statuses[Math.floor(Math.random() * statuses.length)],
        reason: reasons[Math.floor(Math.random() * reasons.length)],
      });
    }

    // Optional: Delete existing appointments
    await Appointment.deleteMany({});
    console.log("🗑️  Deleted existing appointments");

    const createdAppointments = await Appointment.insertMany(appointments);
    console.log(`✅ Successfully created ${createdAppointments.length} appointments for the same day!`);
    console.log(`📅 Date: ${today.toISOString().split('T')[0]}`); // YYYY-MM-DD format
    
    // Show sample appointments with patient names
    console.log("\n📋 Sample appointments (first 5):");
    for (let i = 0; i < Math.min(5, createdAppointments.length); i++) {
      const apt = createdAppointments[i];
      const patient = patients[i];
      const dateOnly = apt.date.toISOString().split('T')[0];
      console.log(`   📅 ${dateOnly} | 👤 ${patient.name} | 📱 ${apt.phone} | ${apt.status} | ${apt.reason}`);
    }

    // Show statistics
    const statusCount = createdAppointments.reduce((acc, apt) => {
      acc[apt.status] = (acc[apt.status] || 0) + 1;
      return acc;
    }, {});
    
    console.log("\n📊 Status distribution:");
    Object.entries(statusCount).forEach(([status, count]) => {
      console.log(`   ${status}: ${count}`);
    });

    mongoose.connection.close();
    console.log("\n✅ Database connection closed");
  } catch (error) {
    console.error("❌ Error creating appointments:", error);
    mongoose.connection.close();
  }
};

createAppointments();