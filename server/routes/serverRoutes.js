
const express = require("express");
const router = express.Router();

const {
    getServers,
    createServer,
    updateServer,
    deleteServer,
    startServer,
    stopServer
} = require("../controllers/serverController");

router.get("/", getServers);
router.post("/", createServer);

router.put("/:id", updateServer);
router.delete("/:id", deleteServer);

router.patch("/:id/start", startServer);
router.patch("/:id/stop", stopServer);

module.exports = router;
