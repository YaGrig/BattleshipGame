import { MOVE_RESULT } from "../constants";

export const boardParser = (ships, moves, board) => {
  const updatedBoard = board.map((row) => row.map((cell) => ({ ...cell })));

  const misses = moves?.filter((item) => item.result === MOVE_RESULT.MISS);
  misses?.map((item) => {
    const { x, y } = item;

    const cell = updatedBoard[y][x];

    updatedBoard[y][x] = {
      ...cell,
      isMiss: true,
    };
    return item;
  }, []);

  ships?.forEach((ship) => {
    ship.positions?.forEach((position) => {
      const { x, y, hit } = position;
      if (
        y >= 0 &&
        y <= updatedBoard.length &&
        x >= 0 &&
        x <= updatedBoard[y].length
      ) {
        const cell = updatedBoard[y][x];

        updatedBoard[y][x] = {
          ...cell,
          hasShip: true,
          shipId: ship._id.toString(),
          isHit: hit,
        };
      }
    });
  });
  return updatedBoard;
};
