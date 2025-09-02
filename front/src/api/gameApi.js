import { apiService } from "./index";

export const gameApi = {
  createGame: (data) => apiService.post("/game", { data }),
  gameData: (gameId) => apiService.get("game/data", { params: { gameId } }),
};
