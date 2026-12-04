const router = require("express").Router();
const User = require("../models/User");
const { auth, admin } = require("../middleware/auth");
router.get("/users", auth, admin, async (req, res) => {
  const users = await User.find().select("-password").sort({ createdAt: -1 });
  res.json({ users });
});
module.exports = router;
