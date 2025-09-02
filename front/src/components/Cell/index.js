import clsx from "clsx";
import styles from "./index.module.scss";
import { useDroppable } from "@dnd-kit/core";

const Cell = ({ cell, onClick, isOpponentBoard, isShipCell }) => {
  const { setNodeRef } = useDroppable({
    id: cell.x.toString() + cell.y,
  });

  return (
    <div
      className={clsx(
        styles.cell,
        cell.isHit && styles.hit,
        cell.isMiss && styles.miss,
        isShipCell && styles.shipChoice,
        !isOpponentBoard && cell.hasShip && styles.ship,
        cell.sunk && styles.hit
      )}
      onClick={!cell.isMiss && !cell.isHit && onClick ? onClick : undefined}
      ref={setNodeRef}
    >
      {cell.isHit ? "X" : cell.isHit ? "•" : "•"}
    </div>
  );
};

export default Cell;
