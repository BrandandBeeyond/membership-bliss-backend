const mongoose = require("mongoose");

const voucherRedeemtionSchema = new mongoose.Schema({
  membershipBookingId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "MembershipBooking",
    required: true,
  },
  categoryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "OfferCategory",
    required: true,
  },
  itemId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
  },
  quantityRequested: {
    type: Number,
    default: 1,
  },

  quantityApproved: {
    type: Number,
    default: 0,
  },
  verificationMethod: {
    type: String,
    enum: ["OTP", "QR", "CODE", "MANUAL"],
    default: "OTP",
  },
  otpCode: String,
  qrCode: String,
  redemptionCode: String,
  status: {
    type: String,
    enum: ["Pending", "Approved", "Rejected", "Expired", "Reversed"],
    default: "Pending",
  },

  requestedAt: { type: Date, default: Date.now },
  approvedAt: Date,
  approvedBy: { type: mongoose.Schema.Types.ObjectId, ref: "Admin" },
  rejectedAt: Date,
  rejectedBy: { type: mongoose.Schema.Types.ObjectId, ref: "Admin" },
  rejectionReason: { type: String, trim: true, default: "" },
  // Set when an admin undoes a redemption made by mistake.
  reversedAt: Date,
  reversedBy: { type: mongoose.Schema.Types.ObjectId, ref: "Admin" },
  reversalReason: { type: String, trim: true, default: "" },
  note: { type: String, trim: true, default: "" },
});

const VoucherRedeemtion = mongoose.model(
  "VoucherRedeemtion",
  voucherRedeemtionSchema,
);

module.exports = VoucherRedeemtion;
