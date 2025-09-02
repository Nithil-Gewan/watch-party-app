import jwt from "jsonwebtoken";

/**
 * Generate JWT token for a given user ID
 * @param {string} id - MongoDB user ID
 * @returns {string} JWT token
 */
export const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
};
