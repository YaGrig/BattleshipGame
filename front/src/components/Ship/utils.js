export const createShipCells = (size, horizontal) => {
  const cells = [];
  for (let i = 0; i < size; i++) {
    const cell = {
      x: horizontal ? i : 0,
      y: horizontal ? 0 : i,
      hasShip: true,
      isHit: false,
      isMiss: false,
      isShipCell: true,
    };
    cells.push(cell);
  }
  return cells;
};
