const userModel = require("../models/userModel");

// GET
exports.getAllUsers = async (req, res) => {
  const users = await userModel.getAllUsers();
  res.json(users);
};

// POST
exports.addUser = async (req, res) => {
  const { name, tech } = req.body;
  const user = await userModel.addUser(name, tech);
  res.json({ message: "User added", data: user });
};

// PUT
exports.updateUser = async (req, res) => {
  const { id } = req.params;
  const { name, tech } = req.body;

  const user = await userModel.updateUser(id, name, tech);
  if (!user) return res.status(404).json({ message: "User not found" });

  res.json({ message: "User updated", data: user });
};

// DELETE
exports.deleteUser = async (req, res) => {
  const { id } = req.params;

  const user = await userModel.deleteUser(id);
  if (!user) return res.status(404).json({ message: "User not found" });

  res.json({ message: "User deleted", data: user });
};
// controllers tell what to do 
//in hotel it was like a chef who tell what to do but in the controller it was like what to do  
//Controller = “What should happen when this API is called?”