import { z } from "zod";
import jwt from "jsonwebtoken";
import Admin from "../models/Admin.pg.js";

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

export const protectAdmin = async (req, res, next) => {
  try {
    const token = req.cookies?.adminToken;
    
    if (!token) {
      return res.status(401).json({ message: "Not authenticated" });
    }

    const decoded = jwt.verify(token, JWT_SECRET);
    const admin = await Admin.findById(decoded.id);
    
    if (!admin) {
      return res.status(401).json({ message: "Admin not found" });
    }
    
    // Set user without password
    req.user = {
      id: admin.id,
      name: admin.name,
      email: admin.email
    };
    
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};

const credSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export const validateCreds = (req, res, next) => {
  try {
    credSchema.parse(req.body);
    next();
  } catch (err) {
    return res.status(400).json({ 
      message: "Invalid input", 
      errors: err.errors 
    });
  }
};
