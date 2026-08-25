const express = require("express");
const router = express.Router();

const authController = require("../Controller/authController");
const movieController = require("../Controller/movieController");
const { authenticateToken, authenticateApiKey } = require("../Middleware/authMiddleware");

// Auth Routes
router.post("/auth/register", authController.register);
router.post("/auth/login", authController.login);
router.get("/auth/me", authenticateToken, authController.me);

// Movie Routes (Protected by API Key)
router.get("/v1/movies", authenticateApiKey, movieController.getAll);
router.get("/v1/movies/:id", authenticateApiKey, movieController.getById);

module.exports = router;
