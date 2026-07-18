const Role = require("../models/role.model");
const Permission = require("../models/permistion.model");

// Create a new role
const createRole = async (req, res) => {
  try {
    const { name, permission } = req.body;
    if (!name) {
      return res.status(400).json({ message: "Role name is required" });
    }
    // Find permissions by name
    const permissionsDocs = await Permission.find({
      name: { $in: permission },
    });
    const permissionIds = permissionsDocs.map((p) => p._id);
    const existingRole = await Role.findOne({
      name: name.trim().toLowerCase(),
    });
    if (existingRole) {
      return res.status(409).json({ message: "Role already exists." });
    }

    const role = await Role.create({ name, permissions: permissionIds });
    const populatedRole = await Role.findById(role._id).populate("permissions");
    res.status(201).json({ message: "Role created", role: populatedRole });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

// Get all roles
const getAllRoles = async (req, res) => {
  try {
    const roles = await Role.find().populate("permissions");
    res.status(200).json(roles);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

// Delete a role by ID
const deleteRole = async (req, res) => {
  try {
    const { id } = req.params;
    const role = await Role.findByIdAndDelete(id);
    if (!role) {
      return res.status(404).json({ message: "Role not found" });
    }
    res.status(200).json({ message: "Role deleted", role });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

module.exports = {
  createRole,
  getAllRoles,
  deleteRole,
};
