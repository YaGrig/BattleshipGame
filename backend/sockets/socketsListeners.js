const { Game } = require("../models/game");
const { User } = require("../models/user");
const {
  getSocketByUserId,
  registerUserSocket,
  removeUserSocket,
} = require("./socketsManager");

const setupSocketListeners = (socket, io) => {
  socket.on("authentificate", (data) => {
    registerUserSocket(socket, data.userId, io);
  });

  socket.on("disconnect", (reason) => {
    removeUserSocket(socket.id);
  });

  socket.on("deleteGame", async (data) => {
    const game = await Game.findById(data.data);
    if (!game) {
      return;
    }

    await game.deleteOne();
  });

  socket.on("joinGame", async (data) => {
    try {
      const { gameId, userId, positions } = data;

      const game = await Game.findById(gameId);
      const opponentId = Array.from(game.players).find(
        ([_, player]) => player.id !== userId
      )[1].id;

      const userCurrent = await User.findById(userId);
      const opponentUser = await User.findById(opponentId);

      game.players.set(userId, {
        userName: userCurrent.userName,
        id: userId,
      });
      game.ships.set(userId, positions);
      game.status = "active";
      await game.save();
      userCurrent.currentGame = gameId;
      opponentUser.currentGame = gameId;
      await userCurrent.save();
      await opponentUser.save();

      const player1Socket = getSocketByUserId(opponentId, io);
      const player2Socket = getSocketByUserId(userId, io);

      if (player1Socket && player2Socket) {
        player1Socket.emit("gameStarted", {
          gameId,
          opponent: opponentId,
          yourTurn: true,
        });

        player2Socket.emit("gameStarted", {
          gameId,
          opponent: userId,
          yourTurn: false,
        });
      }
    } catch (error) {
      console.error("Join game error:", error);
      socket.emit("error", { message: "Failed to join" });
    }
  });

  socket.on("makeMove", async (data) => {
    const { gameId, userId, x, y } = data.data;
    const game = await Game.findById(gameId);
    const opponentId = Array.from(game.players).find(
      ([_, player]) => player.id !== userId
    )[1].id;

    let hitFound = false;

    const targetPlayerShips = game.ships.get(opponentId);

    for (const ship of targetPlayerShips) {
      for (const position of ship.positions) {
        if (position.x === x && position.y === y) {
          position.hit = true;
          hitFound = true;

          const allPositionsHit = ship.positions.every((pos) => pos.hit);
          if (allPositionsHit) {
            ship.sunk = true;
          }
          break;
        }
      }
      if (hitFound) break;
    }

    game.moves = [
      ...game.moves,
      {
        userId,
        x,
        y,
        result: hitFound ? "hit" : "miss",
      },
    ];

    if (!hitFound) {
      game.turn = opponentId;
    }

    targetPlayerShips.map((item) => {
      return item;
    });
    const allShipsSunk = targetPlayerShips.every((ship) => ship.sunk);
    if (allShipsSunk) {
      game.status = "finished";
      game.winner = userId;
    }

    await game.save();

    const player1Socket = getSocketByUserId(userId, io);
    const player2Socket = getSocketByUserId(opponentId, io);

    if (player1Socket) {
      player1Socket.emit("moveResult", game);
    }
    if (player2Socket) {
      player2Socket.emit("moveResult", game);
    }
  });
};

module.exports = setupSocketListeners;
