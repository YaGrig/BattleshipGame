const mongoose = require("mongoose");

const playerSchema = new mongoose.Schema({
  userName: String,
  id: String,
});

const shipSchema = new mongoose.Schema({
  type: String,
  positions: [
    {
      x: { type: Number, min: 0, max: 9 },
      y: { type: Number, min: 0, max: 9 },
      hit: { type: Boolean, default: false },
      miss: { type: Boolean, default: false },
    },
  ],
  sunk: { type: Boolean, default: false },
});

const gameSchema = new mongoose.Schema({
  players: {
    type: Map,
    of: playerSchema,
    required: true,
  },
  status: {
    type: String,
    enum: ["finished", "waiting", "active"],
    default: "waiting",
  },
  turn: String,
  winner: {
    type: String,
  },
  ships: {
    type: Map,
    of: [shipSchema],
    default: new Map(),
  },
  moves: [
    {
      userId: { type: String, required: true },
      x: { type: Number, min: 0, max: 9 },
      y: { type: Number, min: 0, max: 9 },
      result: { type: String, enum: ["hit", "miss", "sunk"] },
      timestamp: { type: Date, default: Date.now },
    },
  ],
  default: [],
});

const Game = mongoose.model("Game", gameSchema);

module.exports = { Game, gameSchema };
