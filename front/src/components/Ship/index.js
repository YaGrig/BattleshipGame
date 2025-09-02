import Cell from "../Cell";
import clsx from "clsx";
import styles from "./index.module.scss";
import { useDraggable } from "@dnd-kit/core";
import { useGame } from "../../context/game-context";
import { createShipCells } from "./utils";

const Ship = ({ size, horizontal = false, id }) => {
  const { positions } = useGame();
  const isDisabled = positions[size].length === 5 - size;
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: id,
    disabled: isDisabled,
  });

  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
      }
    : undefined;

  const shipCells = createShipCells(size, true);

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={clsx(
        styles.wrapper,
        horizontal && styles.horizontal,
        isDisabled && styles.disabled
      )}
    >
      {shipCells.map((cell, index) => {
        return (
          <Cell
            key={index}
            cell={cell}
            isShipCell={true}
            shipSize={size}
            position={index}
          />
        );
      })}
    </div>
  );
};

export default Ship;
