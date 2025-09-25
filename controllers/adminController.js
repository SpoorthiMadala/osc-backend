import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

export const loginAdmin = async (req, res) => {
  const { email, password } = req.body;

  if (
    email === process.env.ADMIN_EMAIL &&
    password === process.env.ADMIN_PASSWORD
  ) {
    const token = jwt.sign(
      { email: process.env.ADMIN_EMAIL, role: "admin" },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );
    return res.json({ token });
  }

  return res.status(400).json({ message: "Invalid credentials" });
};
