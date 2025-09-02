import styles from "./index.module.scss";
import { BUTTON_NAMES } from "./constants";
import { useGame } from "../../../context/game-context";
import Button from "../../Button";
import Input from "../../Input";

export const Buttons = ({
  butonsHidden,
  handleJoinGame,
  handleGameIdChange,
}) => {
  const { resetBoard, startGame } = useGame();
  return (
    <div className={styles.buttons}>
      <Button className={styles.button} onClick={resetBoard}>
        {BUTTON_NAMES.RESET}
      </Button>
      {!butonsHidden && (
        <>
          <Button className={styles.button} onClick={startGame}>
            {BUTTON_NAMES.CREATE}
          </Button>
          <Button className={styles.button} onClick={handleJoinGame}>
            {BUTTON_NAMES.JOIN}
          </Button>
          <label>
            <Input
              placeholder="Game id"
              type="text"
              onChange={handleGameIdChange}
            />
          </label>
        </>
      )}
    </div>
  );
};
