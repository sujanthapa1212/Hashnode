const router = require("express").Router();

router.use("/auth", require("./authRoute"));
router.use("/user", require("./userRoute"));
router.use("/posts", require("./postRoute"));
router.use("/tags",require("./tagRoute"));

router.get("/health", (req, res) => res.json({ status: "ok" }));

module.exports = router;