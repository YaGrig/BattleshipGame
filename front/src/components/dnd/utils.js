export const handleDragEnd = (e, shipDirection, updatePositions) => {
  const { active, over } = e;
  if (!active || !over) {
    return;
  }
  const xDroppable = parseInt(over.id[0]);
  const yDroppable = parseInt(over.id[1]);
  const shipSize = parseInt(active.id);
  const direction = shipDirection;

  const shipPositions = [];
  for (let i = 0; i < shipSize; i++) {
    if (shipSize === 4) {
      if (direction !== "horizontal") {
        shipPositions.push({ x: xDroppable + i - 1, y: yDroppable });
      } else {
        shipPositions.push({ x: xDroppable, y: yDroppable + i - 1 });
      }
    } else if (direction !== "horizontal") {
      shipPositions.push({ x: xDroppable + i, y: yDroppable });
    } else {
      shipPositions.push({ x: xDroppable, y: yDroppable + i });
    }
  }
  const isValidPlacement = shipPositions.every((pos) => {
    const { x, y } = pos;
    return x >= 0 && x <= 10 && y >= 0 && y <= 10;
  });
  if (isValidPlacement) {
    updatePositions(shipSize, shipPositions, active.id);
  }
};
