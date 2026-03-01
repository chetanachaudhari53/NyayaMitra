const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, index: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["user", "lawyer", "admin"], default: "user", index: true },
    language: { type: String, enum: ["en", "hi", "mr"], default: "en" },
    location: { type: String },
    phone: { type: String },

    // Basic account flags
    verified: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },

    // Account activation
    activationToken: { type: String, index: true },
    activationExpires: { type: Date },

    // Password reset
    resetPasswordToken: { type: String, index: true },
    resetPasswordExpires: { type: Date },
    
    // Lawyer-specific fields
    lawyerStatus: { type: String, enum: ["pending", "approved", "rejected"] },
    lawyerVerificationNotes: { type: String, default: "" },
    approvedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    approvedAt: { type: Date },
    specialization: { type: String },
    experience: { type: Number, default: 0 },
    casesResolved: { type: Number, default: 0 },
    rating: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', UserSchema);
