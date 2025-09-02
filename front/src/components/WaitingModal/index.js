import { useEffect } from "react";
import styles from "./index.module.scss";
import { useGame } from "../../context/game-context";
import { INSTRUCTIONS } from "./constants";
import Modal from "../Modal";

const WaitingModal = () => {
  const { gameState } = useGame();

  useEffect(() => {
    if (gameState) {
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [gameState]);

  const handleClick = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(gameState._id);
    }
  };

  return (
    <Modal>
      <h1>{INSTRUCTIONS.LOOKING}</h1>

      <p>
        {INSTRUCTIONS.ID}
        <span className={styles.id} onClick={handleClick}>
          {gameState._id}
        </span>
      </p>
    </Modal>
  );
};

export default WaitingModal;
