const mongoose = require("mongoose");

const meetingSchema = new mongoose.Schema({

  agenda: {
    type: String,
    required: true,
  },

  totalCost: {
    type: Number,
    required: true,
  },

  participants: {
    type: Number,
    required: true,
  },

  duration: {
    type: Number,
    required: true,
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model(
  "Meeting",
  meetingSchema
);