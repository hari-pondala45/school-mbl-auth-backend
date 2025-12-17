import bcrypt from "bcryptjs";
import User from "../models/user.model.js";

export const createUser = async (req, res) => {
  try {
    const { idNumber, password, role } = req.body;

    if (!idNumber || !password || !role) {
      return res.status(400).json({ message: "All fields required" });
    }

    // 🔐 AUTOMATIC HASHING
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      idNumber,
      password: hashedPassword,
      role
    });

    res.status(201).json({
      message: "User created successfully",
      idNumber: user.idNumber,
      role: user.role
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
