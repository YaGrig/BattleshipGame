export const createNewBoard = () => {
  const board = [];
  for (let i = 0; i < 10; i++) {
    board[i] = [];
    for (let j = 0; j < 10; j++) {
      board[i][j] = {
        x: j,
        y: i,
        hasShip: false,
        isHit: false,
        shipId: null,
        isMiss: false,
      };
    }
  }
  return board;
};
