const mongoose = require("mongoose");

const ShipSchema = new mongoose.Schema({
  name: {
    type: String,
    enum: ["oneCell", "twoCell", "threeCell", "fourCell"],
    required: true,
  },
  size: {
    type: Number,
    default: 0,
  },
  hits: [
    {
      x: { type: Number, required: true },
      y: { type: Number, required: true },
    },
  ],
  coordinates: [
    {
      x: { type: Number, required: true },
      y: { type: Number, required: true },
    },
  ],
  isSunk: Boolean,
});

const Ship = mongoose.model("Ship", ShipSchema);

module.exports = { Ship, ShipSchema };
