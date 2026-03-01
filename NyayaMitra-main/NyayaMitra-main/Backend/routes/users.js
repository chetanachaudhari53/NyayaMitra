var express = require("express");
var router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const JWT_SECRET = "NyayaMitra_secret";

function getTokenFromReq(req) {
  const header = req.headers["authorization"];
  if (header && header.startsWith("Bearer "))
    return header.replace("Bearer ", "");
  if (req.cookies && req.cookies.token) return req.cookies.token;
  return null;
}

function auth(req, res, next) {
  const token = getTokenFromReq(req);
  if (!token) return res.status(401).json({ message: "No token" });
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ message: "Invalid token" });
  }
}

function adminAuth(req, res, next) {
  auth(req, res, () => {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: "Admin access required" });
    }
    next();
  });
}

// Signup
router.post("/signup", async (req, res) => {
  try {
    const { name, email, password, role, language, location, specialization } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(400).json({ message: "Email already exists" });
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({
      name,
      email,
      password: hashedPassword,
      role,
      language,
      location,
      specialization: role === "lawyer" ? specialization : undefined,
      verified: role === "lawyer" ? false : true,
      lawyerStatus: role === "lawyer" ? "pending" : undefined,
    });
    await user.save();
    res.status(201).json({ message: "Signup successful. Awaiting admin approval." });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// Login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ message: "Invalid credentials" });

    // prevent lawyers from logging in until admin approval
    if (user.role === 'lawyer') {
      if (user.lawyerStatus === 'pending') {
        return res.status(403).json({ message: 'Lawyer account pending admin approval' });
      }
      if (user.lawyerStatus === 'rejected') {
        return res.status(403).json({ message: 'Lawyer account has been rejected' });
      }
    }

    const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, {
      expiresIn: "7d",
    });

    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
      path: "/",
    });

    const userObj = user.toObject();
    delete userObj.password;
    res.json({ user: userObj });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// Auth me
router.get("/auth/me", auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({ user });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// Update current user profile (e.g., language, location, phone, name)
router.patch('/me', auth, async (req, res) => {
  try {
    const allowed = ['name', 'language', 'location', 'phone', 'specialization'];
    const updates = {};
    for (const key of allowed) {
      if (req.body[key] !== undefined) updates[key] = req.body[key];
    }
    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ message: 'No valid fields provided for update' });
    }
    const user = await User.findByIdAndUpdate(req.user.id, updates, { new: true }).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ message: 'Profile updated', user });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Logout
router.post("/auth/logout", (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    sameSite: "lax",
    secure: false,
    path: "/",
  });
  res.json({ message: "Logged out" });
});

// Debug endpoint to check authentication status
router.get("/auth/debug", (req, res) => {
  const token = getTokenFromReq(req);
  res.json({
    hasToken: !!token,
    tokenLength: token ? token.length : 0,
    cookies: req.cookies,
    headers: req.headers,
  });
});

// Get all approved lawyers (public endpoint)
router.get("/lawyers", async (req, res) => {
  try {
    const lawyers = await User.find({ 
      role: "lawyer", 
      lawyerStatus: "approved" 
    }).select("-password -lawyerStatus -lawyerVerificationNotes -approvedBy -approvedAt");
    res.json({ lawyers });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// Admin: Get pending lawyer requests
router.get("/admin/lawyers/pending", adminAuth, async (req, res) => {
  try {
    const pendingLawyers = await User.find({ 
      role: "lawyer", 
      lawyerStatus: "pending" 
    }).select("-password");
    res.json({ lawyers: pendingLawyers });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// Admin: Get all lawyers (approved + rejected + pending)
router.get("/admin/lawyers", adminAuth, async (req, res) => {
  try {
    const { status } = req.query; // pending, approved, rejected, or all
    const query = { role: "lawyer" };
    if (status && status !== "all") {
      query.lawyerStatus = status;
    }
    const lawyers = await User.find(query)
      .populate("approvedBy", "name email")
      .select("-password");
    res.json({ lawyers });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// Admin: Approve lawyer
router.patch("/admin/lawyers/:id/approve", adminAuth, async (req, res) => {
  try {
    const { notes } = req.body;
    const lawyer = await User.findByIdAndUpdate(
      req.params.id,
      {
        lawyerStatus: "approved",
        approvedBy: req.user.id,
        approvedAt: new Date(),
        lawyerVerificationNotes: notes || "",
        verified: true,
      },
      { new: true }
    ).select("-password");
    
    if (!lawyer) return res.status(404).json({ message: "Lawyer not found" });
    res.json({ message: "Lawyer approved successfully", lawyer });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// Admin: Reject lawyer
router.patch("/admin/lawyers/:id/reject", adminAuth, async (req, res) => {
  try {
    const { reason } = req.body;
    const lawyer = await User.findByIdAndUpdate(
      req.params.id,
      {
        lawyerStatus: "rejected",
        lawyerVerificationNotes: reason || "",
      },
      { new: true }
    ).select("-password");
    
    if (!lawyer) return res.status(404).json({ message: "Lawyer not found" });
    res.json({ message: "Lawyer rejected", lawyer });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// Debug endpoint to check authentication status (remove in production)
// router.get("/auth/debug", (req, res) => { ... });

module.exports = router;
module.exports.auth = auth;
module.exports.adminAuth = adminAuth;
module.exports.getTokenFromReq = getTokenFromReq;
