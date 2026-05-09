const express = require("express");
const router = express.Router();

const userController = require("../controllers/userController");

/* REGISTER */
router.post("/register", userController.registerUser);

/* LOGIN */
router.post("/login", userController.loginUser);

/* DASHBOARD */
router.get("/dashboard", userController.getUserDashboard);

/* CREATE REQUEST */
router.post("/create-request", userController.createRequest);

/* LOGOUT */
router.get("/logout", userController.logoutUser);

module.exports = router;