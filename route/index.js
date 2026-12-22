const router = require("express").Router();

router.use("/auth", require("./authRoutes"));
router.use("/user", require("./userRoute"));

router.get("/health", (req, res) => res.json({ status: "ok" }));

module.exports = router;