const User = require("../models/user.model.js");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const QRCode = require("qrcode");

const registerUser = async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;

    if (!name || !email || !password || !phone)
      return res.status(400).json({ message: "All fields are required" });

    const userExist = await User.findOne({ email });
    if (userExist)
      return res.status(400).json({ message: "User already exists" });

    const hashPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      name,
      email,
      password: hashPassword,
      phone,
    });

    // ✅ Generate a QR code (don’t include password)
    const qrData = `http://localhost:4000/api/users/fidelity/${newUser._id}`;
    const qrImage = await QRCode.toDataURL(qrData);

    newUser.qrcode = qrImage;
    await newUser.save();

    const token = jwt.sign(
      { email: newUser.email, id: newUser._id },
      process.env.SECRET_KEY,
      { expiresIn: "1w" }
    );

    // ✅ Send response
    return res.status(201).json({
      message: "Register successfully",
      token,
      user: newUser,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server Error", error });
  }
};

const SignIn = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ message: "All fields are required" });

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "User Not Found" });

    const match = await bcrypt.compare(password, user.password);
    if (!match)
      return res.status(400).json({ message: "Email or Password is incorrect" });

    const token = jwt.sign({ id: user._id }, process.env.SECRET_KEY, {
      expiresIn: "1w",
    });

    const userLogged = {
      name: user.name,
      email: user.email,
      id: user._id,
      role: user.role,
    };

    return res
      .status(200)
      .json({ message: "SignIn successfully", token, userLogged });
  } catch (error) {
    console.error("SignIn error:", error);
    return res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// Example: Get all users
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json(users); // ✅ ADD THIS LINE - you forgot to send the response!
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

const getUser = async (req, res) => {
  const { id } = req.params;

  const user = await User.findById(id);

  if (!user) {
    return res.status(404).json({ message: "User Not Found" });
  }

  res.status(200).json({ message: user });
};
const deleteUsers = async (req, res) => {
  const { id } = req.params;

  const user = await User.findByIdAndDelete(id);

  if (!user) {
    return res.status(404).json({ message: "User Not Found" });
  }

  res.status(200).json({ message: `Deleted user ${user} successfully` });
};

const updateUser = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!user) {
      return res.status(404).json({ message: "User Not Found" });
    }

    res.status(200).json({ message: "User updated successfully", user });
  } catch (err) {
    console.error("Update error:", err);
    res.status(500).json({ message: "Server error", error: err });
  }
};


const Getfidelity = async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await User.findById(userId);

    if (!user) return res.status(404).send("User not found");

    res.status(200).send(`
      <html>
        <head>
          <title>Fidelity Info</title>
          <style>
            body {
              font-family: Arial, sans-serif;
              background: #f7f7f7;
              padding: 30px;
              color: #333;
            }
            .card {
              background: #fff;
              border-radius: 10px;
              padding: 20px;
              max-width: 400px;
              margin: 0 auto;
              box-shadow: 0 2px 6px rgba(0,0,0,0.1);
              text-align: center;
            }
            h1 { color: #0078d7; }
            button {
              background: #0078d7;
              color: white;
              border: none;
              padding: 10px 20px;
              border-radius: 6px;
              cursor: pointer;
            }
            button:hover {
              background: #005fa3;
            }
          </style>
        </head>
        <body>
          <div class="card">
            <h1>Welcome, ${user.name}!</h1>
            <p><b>Email:</b> ${user.email}</p>
            <p><b>Phone:</b> ${user.phone}</p>
            <p><b>Fidelity Count:</b> ${user.count || 0}</p>
          </div>
        </body>
      </html>
    `);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
};


const incremetCount = async (req, res) => {
  try {
    const { id } = req.params;
    const { increment } = req.body; // expects { increment: 1 } or { increment: -1 }
    
    const updatedUser = await User.findByIdAndUpdate(
      id,
      { $inc: { count: increment || 1 } }, // atomic increment
      { new: true, runValidators: true }
    );

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(updatedUser);
  } catch (error) {
    console.error("Error incrementing count:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};


module.exports = {
  getAllUsers,
  registerUser,
  SignIn,
  deleteUsers,
  Getfidelity,
  getUser,
  updateUser,
  incremetCount
};
