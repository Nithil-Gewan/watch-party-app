import User from "../models/User.js";
import { generateToken } from "../utils/token.js";

export const register = async (req, res) => {
  const { username, password } = req.body;
  try {
    const exists = await User.findOne({ username });
    if (exists) return res.status(400).json({ message: "User exists" });

    const user = await User.create({ username, password });
    res.json({ token: generateToken(user._id), user: { id: user._id, username } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const login = async (req, res) => {
  const { username, password } = req.body;
  try {
    const user = await User.findOne({ username });
    console.log(user);
    if (!user || !(await user.matchPassword(password)))
      return res.status(400).json({ message: "Invalid credentials" });

    res.json({ token: generateToken(user._id), user: { id: user._id, username } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
