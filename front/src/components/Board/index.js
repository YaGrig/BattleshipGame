import CellsGrid from "./CellsGrid";
import styles from "./index.module.scss";

const GameBoard = ({ board, isOpponentBoard }) => {
  return (
    <div className={styles.boards}>
      <div className={styles.coordinates}>
        <CellsGrid board={board} isOpponentBoard={isOpponentBoard} />
      </div>
    </div>
  );
};

export default GameBoard;
