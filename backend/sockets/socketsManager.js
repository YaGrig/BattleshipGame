const socketUserMap = new Map();
const userSocketMap = new Map();

module.exports = {
  registerUserSocket: (socket, userId, io) => {
    socketUserMap.set(userId, socket.id);
    userSocketMap.set(socket.id, userId);
  },

  removeUserSocket: (socketId) => {
    const userId = userSocketMap.get(socketId);
    if (userId) {
      socketUserMap.delete(userId);
    }
    userSocketMap.delete(socketId);
  },

  getSocketByUserId: (userId, io) => {
    const socketId = socketUserMap.get(userId);
    return socketId ? io.sockets.sockets.get(socketId) : null;
  },
};
