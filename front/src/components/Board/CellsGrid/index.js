import { useCallback } from "react";
import { useGame } from "../../../context/game-context";
import Cell from "../../Cell";
import styles from "./index.module.scss";
import { useUser } from "../../../context/user-context";

const CellsGrid = ({ board, isOpponentBoard }) => {
  const { makeMove, isMyTurn } = useGame();
  const { currentUser } = useUser();

  const handleMakeMove = useCallback(
    (x, y) => {
      makeMove({
        gameId: currentUser.currentGame,
        userId: currentUser._id,
        x,
        y,
      });
    },
    [currentUser._id, currentUser.currentGame, makeMove]
  );

  return (
    <div className={styles.grid}>
      {board.map((row, rowIndex) =>
        row.map((cell, colIndex) => (
          <Cell
            key={`${rowIndex}-${colIndex}`}
            cell={cell}
            isOpponentBoard={isOpponentBoard}
            onClick={() =>
              isMyTurn && isOpponentBoard && handleMakeMove(colIndex, rowIndex)
            }
          />
        ))
      )}
    </div>
  );
};

export default CellsGrid;
