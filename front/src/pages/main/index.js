import GameBoard from "../../components/Board";
import Palette from "../../components/Palette";
import { DndContext } from "@dnd-kit/core";
import Login from "../../components/Login";
import { useGame } from "../../context/game-context";
import { useUser } from "../../context/user-context";
import styles from "./index.module.scss";
import WaitingModal from "../../components/WaitingModal";
import { useEffect, useState } from "react";
import { handleDragEnd } from "../../components/dnd/utils";
import { GAME_STATUSES, TURN } from "../../constants";

export const Main = () => {
  const {
    updatePositions,
    shipDirection,
    board,
    gameState,
    enemyBoard,
    winner,
    isMyTurn,
  } = useGame();

  const { currentUser } = useUser();

  const [loginOpen, setLoginOpen] = useState(true);

  useEffect(
    () => setLoginOpen(!Object.keys(currentUser).length > 0),
    [currentUser],
    []
  );

  return (
    <DndContext
      onDragEnd={(e) => handleDragEnd(e, shipDirection, updatePositions)}
    >
      <h1 className={styles.turn}>
        {gameState?.status === GAME_STATUSES.ACTIVE &&
          (isMyTurn ? TURN.MY : TURN.OPPONENT)}
      </h1>

      <h2 className={styles.turn}>
        {winner &&
          (winner === currentUser._id
            ? "You won last game"
            : "you lost last game")}
      </h2>

      <div className={styles.wrapper}>
        <GameBoard board={board} />
        {loginOpen && <Login handleModal={setLoginOpen} />}
        {gameState?.status === GAME_STATUSES.WAITING && <WaitingModal />}
        {gameState?.status === GAME_STATUSES.ACTIVE ? (
          <GameBoard isOpponentBoard board={enemyBoard} />
        ) : (
          <>
            <Palette />
          </>
        )}
      </div>
    </DndContext>
  );
};
