const Permission = require("../models/permistion.model");

// Create a new permission
const createPermission = async (req, res) => {
  try {
    const { name, description } = req.body;
    if (!name) {
      return res.status(400).json({ message: "Permission name is required" });
    }
    const permission = await Permission.create({ name, description });
    res.status(201).json({ message: "Permission created", permission });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

// Get all permissions
const getAllPermissions = async (req, res) => {
  try {
    const permissions = await Permission.find();
    res.status(200).json(permissions);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

// Delete a permission by ID
const deletePermission = async (req, res) => {
  try {
    const { id } = req.params;
    const permission = await Permission.findByIdAndDelete(id);
    if (!permission) {
      return res.status(404).json({ message: "Permission not found" });
    }
    res.status(200).json({ message: "Permission deleted", permission });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

module.exports = {
  createPermission,
  getAllPermissions,
  deletePermission,
};