const router = require("express").Router();

router.use("/auth", require("./authRoutes"));

router.get("/health", (req, res) => res.json({ status: "ok" }));

module.exports = router;