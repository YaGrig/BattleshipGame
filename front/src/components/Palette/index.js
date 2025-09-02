import { useCallback, useMemo, useState } from "react";
import styles from "./index.module.scss";
import { useGame } from "../../context/game-context";
import { useUser } from "../../context/user-context";
import { SHIP_SIZES } from "../../constants";
import ShipItem from "./ShipItem";
import { Buttons } from "./Buttons";

const Palette = () => {
  const { positions, joinGame, gameError, setGameError, gameState } = useGame();
  const { currentUser } = useUser();
  const [gameId, setGameId] = useState("");
  const butonsHidden = useMemo(() => !!gameState, [gameState]);

  const handleJoinGame = useCallback(() => {
    const arrayOfShips = Object.values(positions).flat();

    if (arrayOfShips.length !== 10) {
      setGameError("fill the board");
      return;
    }

    joinGame({
      userId: currentUser._id,
      gameId: gameId,
      positions: arrayOfShips,
    });
  }, [positions, joinGame, currentUser._id, gameId, setGameError]);

  const handleGameIdChange = (e) => {
    setGameId(e.target.value);
  };

  return (
    <div className={styles.palette}>
      {SHIP_SIZES.map((size) => (
        <ShipItem key={size} size={size} count={positions[size]?.length || 0} />
      ))}
      <div>
        <Buttons
          handleJoinGame={handleJoinGame}
          butonsHidden={butonsHidden}
          handleGameIdChange={handleGameIdChange}
        />
        {gameError && <span className={styles.error}>{gameError}</span>}
      </div>
    </div>
  );
};

export default Palette;
