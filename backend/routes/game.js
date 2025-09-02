var express = require('express');
var router = express.Router();
const gameController = require("../controllers/game-controller.js");


router.post('/', gameController.createGame);
router.get("/data", gameController.getGameData);
router.post("/end", gameController.endGame);


module.exports = router;
