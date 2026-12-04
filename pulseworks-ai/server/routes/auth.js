const router = require("express").Router();
const c = require("../controllers/authController");
const { auth } = require("../middleware/auth");
router.post("/signup", c.signup);
router.post("/login", c.login);
router.post("/logout", auth, c.logout);
router.get("/me", auth, c.me);
module.exports = router;
