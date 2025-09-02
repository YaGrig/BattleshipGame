import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { createNewBoard } from "../components/Board/utils";
import { gameApi } from "../api/gameApi";
import { usersApi } from "../api/userApi";
import { useSocketConnections } from "../api/io";
import { useUser } from "./user-context";
import { boardParser } from "./utils";

const GameContext = createContext();

const emptyBoard = {
  1: [],
  2: [],
  3: [],
  4: [],
};

export const GameProvider = ({ children }) => {
  const { currentUser } = useUser();
  const [positions, setPositions] = useState(emptyBoard);
  const [board, setBoard] = useState([]);
  const [gameError, setGameError] = useState("");

  const {
    joinGame,
    placeShips,
    makeMove,
    setGameState,
    authentificate,
    gameState,
  } = useSocketConnections();

  const isMyTurn = useMemo(
    () => gameState?.turn === currentUser?._id,
    [currentUser?._id, gameState?.turn]
  );

  const winner = useMemo(() => {
    if (gameState?.winner) {
      return gameState.winner;
    }
  }, [gameState]);

  const opponentId = useMemo(() => {
    if (
      gameState &&
      gameState.players &&
      typeof gameState.players === "object"
    ) {
      return Object.keys(gameState.players).filter(
        (item) => item !== currentUser._id
      )[0];
    }
    return undefined;
  }, [currentUser._id, gameState]);

  const [shipDirection, setShipDirection] = useState("horizontal");
  const toggleDirection = () => {
    setShipDirection((prev) =>
      prev === "horizontal" ? "vertical" : "horizontal"
    );
  };

  useEffect(() => {
    setBoard(createNewBoard());
  }, []);

  useEffect(() => {
    if (currentUser) {
      authentificate(currentUser._id);
    }
  }, [authentificate, currentUser, currentUser._id]);

  const parsedPositions = useMemo(() => {
    const pos = Object.values(positions);
    return pos
      .flat()
      .map((item) => item.positions)
      .flat();
  }, [positions]);

  const updatePositions = (size, positions, shipId) => {
    setPositions((prev) => {
      const newPositions = { ...prev };

      const occupied = new Set();

      const addOccupied = (x, y) => {
        if (x >= 0 && x < 10 && y >= 0 && y < 10) {
          occupied.add(`${x},${y}`);
        }
      };

      Object.values(newPositions).forEach((ships) => {
        ships.forEach((ship) => {
          ship.positions.forEach(({ x, y }) => {
            addOccupied(x, y);
            addOccupied(x - 1, y - 1);
            addOccupied(x - 1, y);
            addOccupied(x - 1, y + 1);
            addOccupied(x, y - 1);
            addOccupied(x, y + 1);
            addOccupied(x + 1, y - 1);
            addOccupied(x + 1, y);
            addOccupied(x + 1, y + 1);
          });
        });
      });

      const canPlace = positions.every(({ x, y }) => {
        if (x < 0 || x >= 10 || y < 0 || y >= 10) return false;
        return !occupied.has(`${x},${y}`);
      });

      if (!canPlace) {
        return prev;
      }

      if (!newPositions[size]) {
        newPositions[size] = [];
      }
      newPositions[size].push({
        type: shipId,
        positions: positions,
      });

      return newPositions;
    });
  };

  const resetBoard = useCallback(() => {
    setPositions(emptyBoard);
  }, []);

  const parsedBoard = useMemo(() => {
    if (gameState) {
      return boardParser(
        gameState?.ships?.[currentUser._id],
        gameState?.moves,
        board
      );
    } else {
      const updatedBoard = board.map((row) => row.map((cell) => ({ ...cell })));
      parsedPositions.map((item) => {
        const { x, y } = item;
        updatedBoard[y][x] = {
          ...updatedBoard[y][x],
          hasShip: true,
        };
        return item;
      });
      return updatedBoard;
    }
  }, [board, currentUser._id, gameState, parsedPositions]);

  const enemyBoard = useMemo(() => {
    if (gameState) {
      return boardParser(
        gameState?.ships?.[opponentId],
        gameState?.moves,
        board
      );
    }
  }, [board, gameState, opponentId]);

  const startGame = useCallback(async () => {
    const user = await usersApi.getCurrentUser();
    const arrayOfShips = Object.values(positions).flat();

    if (arrayOfShips.length !== 10) {
      setGameError("fill the board");
      return;
    }

    const res = await gameApi.createGame({
      user: user.data,
      positions: arrayOfShips,
    });
    const { game } = res.data;

    setGameState(game);
  }, [positions, setGameState]);

  return (
    <GameContext.Provider
      value={{
        positions,
        updatePositions,
        parsedPositions,
        resetBoard,
        gameState,
        board: parsedBoard || board,
        startGame,
        gameError,
        toggleDirection,
        shipDirection,
        isMyTurn,
        enemyBoard,
        setGameError,
        joinGame,
        placeShips,
        makeMove,
        winner,
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  return useContext(GameContext);
};
