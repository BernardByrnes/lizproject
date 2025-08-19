const mongoose = require("mongoose");

const chickrequestformSchema = new mongoose.Schema(
  {
    farmerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Youthfarmer",
      required: true,
    },
    chicktype: {
      type: String,
      required: true,
      enum: ["layer", "broiler"], // Example of chick types
    },
    quantity: {
      type: Number,
      required: true,
      min: 100, // Ensure quantity is at least 100
      max: 500,
    },
    preferreddeliverydate: {
      type: Date,
      required: true,
    },
    status: {
      type: String,
      required: true,
      enum: ["Pending", "Approved", "Rejected"],
      default: "Pending",
    },
    additionalnotes: {
      type: String,
      required: false, // Optional field
    },
  },
  { timestamps: true }
);

// Ensure no legacy unique index remains on email
// This schema no longer has an email field; drop it if present in DB
chickrequestformSchema.index({ email: 1 }, { unique: false, sparse: true });
module.exports = mongoose.model("Chickrequestform", chickrequestformSchema);
