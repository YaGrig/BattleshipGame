import { useState, useCallback, useEffect } from "react";
import { useUser } from "../context/user-context";
import { gameApi } from "./gameApi";
import { io } from "socket.io-client";
import { GAME_STATUSES } from "../constants";

export const socket = io(process.env.REACT_APP_API_BASE_URL, {
  withCredentials: true,
});

export const useSocketConnections = () => {
  const { currentUser } = useUser();
  const [gameState, setGameState] = useState();
  const [gameStatus, setGameStatus] = useState(GAME_STATUSES.NONE);

  useEffect(() => {
    if (currentUser.currentGame) {
      const loadGame = async () => {
        const gameData = await gameApi.gameData(currentUser.currentGame);
        setGameState(gameData.data.game);
      };
      loadGame();
    }
  }, [currentUser]);

  useEffect(() => {
    if (gameState?.winner) {
      socket.emit("deleteGame", gameState._id);
    }
  }, [gameState]);

  useEffect(() => {
    if (!socket) return;

    socket.on("moveResult", async (data) => {
      setGameState(data);
    });

    socket.on("gameStarted", async () => {
      const res = await gameApi.gameData(currentUser.currentGame);
      setGameState(res);
      setGameStatus(GAME_STATUSES.ACTIVE);
    });

    socket.on("error", (error) => {
      console.error("Socket error:", error);
    });

    return () => {
      socket.off("connect");
      socket.off("disconnect");
      socket.off("gameState");
      socket.off("error");
    };
  }, [currentUser.currentGame]);

  const joinGame = useCallback((playerData) => {
    socket.emit("joinGame", playerData);
  }, []);

  const makeMove = useCallback((data) => {
    socket.emit("makeMove", { data });
  }, []);

  const authentificate = useCallback((userId) => {
    socket.emit("authentificate", { userId });
  }, []);

  return {
    joinGame,
    makeMove,
    socket,
    gameState,
    setGameState,
    gameStatus,
    setGameStatus,
    authentificate,
  };
};
