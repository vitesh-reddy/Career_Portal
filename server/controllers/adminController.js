import Admin from "../models/Admin.js";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
  console.error('❌ JWT_SECRET is not defined in environment variables!');
  process.exit(1);
}

const generateToken = (res, userId) => {
  const token = jwt.sign({ id: userId }, JWT_SECRET, { expiresIn: "24h" });

  const mode = process.env.NODE_ENV;
  const isProduction = mode === "production";

  res.cookie("adminToken", token, {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? "None" : "Lax",
    maxAge: 24 * 60 * 60 * 1000, // 24 hours
  });

  return token;
};

export const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate input
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
        data: null
      });
    }

    // Find admin
    const admin = await Admin.findOne({ email });
    if (!admin) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
        data: null
      });
    }

    // Check password
    const isPasswordValid = await admin.matchPassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
        data: null
      });
    }

    // Generate token
    generateToken(res, admin._id);

    // Success response
    return res.status(200).json({
      success: true,
      message: "Login successful",
      data: {
        admin: {
          id: admin._id,
          name: admin.name,
          email: admin.email
        }
      }
    });
  } catch (error) {
    console.error('❌ Login error:', error);
    return res.status(500).json({
      success: false,
      message: "Internal server error during login",
      data: null
    });
  }
};

export const logoutAdmin = (req, res) => {
  try {
    res.clearCookie("adminToken");
    return res.status(200).json({
      success: true,
      message: "Logged out successfully",
      data: null
    });
  } catch (error) {
    console.error('❌ Logout error:', error);
    return res.status(500).json({
      success: false,
      message: "Error during logout",
      data: null
    });
  }
};

export const getAdminProfile = async (req, res) => {
  try {
    const admin = await Admin.findById(req.user.id).select("name email");
    
    if (!admin) {
      return res.status(404).json({
        success: false,
        message: "Admin not found",
        data: null
      });
    }

    return res.status(200).json({
      success: true,
      message: "Admin profile retrieved successfully",
      data: {
        id: admin._id,
        name: admin.name,
        email: admin.email
      }
    });
  } catch (error) {
    console.error('❌ Get profile error:', error);
    return res.status(500).json({
      success: false,
      message: "Error retrieving admin profile",
      data: null
    });
  }
};

export const createDefaultAdmin = async (req, res) => {
  try {
    const { email, password, name } = req.body;

    // Validate input
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
        data: null
      });
    }

    // Check if admin exists
    const existing = await Admin.findOne({ email });
    if (existing) {
      return res.status(400).json({
        success: false,
        message: "Admin with this email already exists",
        data: null
      });
    }

    // Create new admin
    const admin = new Admin({
      name: name || 'Admin',
      email,
      password,
    });

    await admin.save();

    return res.status(201).json({
      success: true,
      message: "Admin created successfully",
      data: {
        admin: {
          id: admin._id,
          email: admin.email,
          name: admin.name
        }
      }
    });
  } catch (error) {
    console.error('❌ Create admin error:', error);
    return res.status(500).json({
      success: false,
      message: "Error creating admin account",
      data: null
    });
  }
};
