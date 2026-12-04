const router = require("express").Router();
const c = require("../controllers/taskController");
const { auth } = require("../middleware/auth");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const dir = path.join(__dirname, "..", "uploads");
fs.mkdirSync(dir, { recursive: true });
const storage = multer.diskStorage({
  destination: (_, __, cb) => cb(null, dir),
  filename: (_, file, cb) =>
    cb(
      null,
      Date.now() +
        "-" +
        Math.random().toString(36).slice(2) +
        path.extname(file.originalname).toLowerCase(),
    ),
});
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_, file, cb) =>
    ["image/png", "image/jpeg"].includes(file.mimetype)
      ? cb(null, true)
      : cb(new Error("Only PNG and JPG images are allowed")),
});
router.use(auth);
router.get("/", c.list);
router.post("/", c.create);
router.get("/:id", c.get);
router.patch("/:id", c.update);
router.delete("/:id", c.remove);
router.post("/:id/attachments", upload.single("file"), c.upload);
router.delete("/:id/attachments/:attachmentId", c.removeAttachment);
module.exports = router;
