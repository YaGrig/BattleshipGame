const { Game } = require("../models/game");
const { User } = require("../models/user");

exports.getGameData = async (req, res) => {
  try {
    const { gameId } = req.query;
    const game = await Game.findById(gameId);
    res.status(203).json({ game });
  } catch (error) {
    console.error(error);
    res.send(error);
  }
};

exports.createGame = async (req, res) => {
  try {
    const { data } = req.body;
    const game = new Game({
      players: {
        [data.user._id]: {
          userName: data.user.userName,
          id: data.user._id,
        },
      },
      ships: {
        [data.user._id]: data.positions,
      },
      status: "waiting",
      turn: data.user._id,
    });
    await game.save();

    const userDb = await User.findById(data.user._id);
    userDb.currentGame = game._id;
    await userDb.save();

    req.session.user = userDb;
    res.json({ game });
  } catch (error) {
    console.error(error);
    res.send(error);
  }
};

exports.endGame = async (req, res) => {
  delete req.session.gameId;
  req.session.save((err) => {
    if (err) {
      return res.status(500).json({ error: "Failed to update session" });
    }
    res.json({ success: true });
  });
};

exports.placeShips = async (req, res) => {
  try {
    const { user, currentGame, ships } = req.body;
    Game.collection.findOneAndUpdate(
      { _id: currentGame._id },
      {
        ships: {
          [user._id]: ships,
        },
      }
    );

    User.collection.findOne({ _id: user._id }, { ships: ships }, { new: true });
    res.status(200).json({ message: "Ships placed" });
  } catch (error) {
    console.error(error);
  }
};
