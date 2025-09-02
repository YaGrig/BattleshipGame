var express = require("express");
var router = express.Router();
const userController = require("../controllers/user-controller");

router.post("/", userController.createUser);
router.get("/", userController.getCurrentUser);
router.get("/logout", userController.logout);
router.post("/login", userController.logIn);

module.exports = router;
