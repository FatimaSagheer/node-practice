const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");


router.post("/", userController.createUser);
router.get("/", userController.getUsers);
router.put("/:id", userController.updateUser);
router.delete("/:id", userController.deleteUser);
// GET /users?age=25
// READ (ALL USERS)

module.exports = router;