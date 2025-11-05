import User from "../models/User.js";
import bcrypt from "bcryptjs";
import { generateToken, verifyToken } from "../services/authService.js";

export const userResolvers = {
  Query: {
    me: async (_, __, context) => {
      const token = context.headers.authorization?.split(" ")[1];
      if (!token) throw new Error("Unauthorized");

      const decoded = verifyToken(token);
      if (!decoded) throw new Error("Invalid token");

      const user = await User.findById(decoded.id);
      if (!user) throw new Error("User not found");

      return user;
    },
  },

  Mutation: {
    signup: async (_, { name, email, password }) => {
      const existingUser = await User.findOne({ email });
      if (existingUser) throw new Error("User already exists");

      const user = new User({ name, email, password });
      await user.save();

      const token = generateToken(user);
      return { id: user.id, name: user.name, email: user.email, token };
    },

    login: async (_, { email, password }) => {
      const user = await User.findOne({ email });
      if (!user) throw new Error("User not found");

      const isMatch = await user.comparePassword(password);
      if (!isMatch) throw new Error("Invalid credentials");

      const token = generateToken(user);
      return { id: user.id, name: user.name, email: user.email, token };
    },
  },
};
