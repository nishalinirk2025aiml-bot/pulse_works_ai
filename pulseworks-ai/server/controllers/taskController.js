const Task = require("../models/Task");
exports.list = async (req, res) => {
  try {
    const tasks = await Task.find({ owner: req.user._id }).sort({
      updatedAt: -1,
    });
    res.json({ tasks });
  } catch (e) {
    res.status(500).json({ message: "Could not load tasks" });
  }
};
exports.create = async (req, res) => {
  try {
    const { title, description, status, priority, dueDate } = req.body;
    if (!title || title.trim().length < 3 || title.trim().length > 120)
      return res
        .status(400)
        .json({ message: "Title must be 3-120 characters" });
    const task = await Task.create({
      title: title.trim(),
      description,
      status,
      priority,
      dueDate: dueDate || null,
      owner: req.user._id,
    });
    res.status(201).json({ task });
  } catch (e) {
    res.status(400).json({ message: e.message || "Invalid task" });
  }
};
exports.get = async (req, res) => {
  const task = await Task.findOne({ _id: req.params.id, owner: req.user._id });
  if (!task) return res.status(404).json({ message: "Task not found" });
  res.json({ task });
};
exports.update = async (req, res) => {
  try {
    if (
      req.body.title !== undefined &&
      (req.body.title.trim().length < 3 || req.body.title.trim().length > 120)
    )
      return res
        .status(400)
        .json({ message: "Title must be 3-120 characters" });
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, owner: req.user._id },
      { $set: req.body },
      { new: true, runValidators: true },
    );
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json({ task });
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};
exports.remove = async (req, res) => {
  const task = await Task.findOneAndDelete({
    _id: req.params.id,
    owner: req.user._id,
  });
  if (!task) return res.status(404).json({ message: "Task not found" });
  res.json({ message: "Task deleted" });
};
exports.upload = async (req, res) => {
  const task = await Task.findOne({ _id: req.params.id, owner: req.user._id });
  if (!task) return res.status(404).json({ message: "Task not found" });
  const f = req.file;
  const item = {
    originalName: f.originalname,
    filename: f.filename,
    mimetype: f.mimetype,
    size: f.size,
    url: `/uploads/${f.filename}`,
  };
  task.attachments.push(item);
  await task.save();
  res.status(201).json({ task, attachment: task.attachments.at(-1) });
};
exports.removeAttachment = async (req, res) => {
  const task = await Task.findOne({ _id: req.params.id, owner: req.user._id });
  if (!task) return res.status(404).json({ message: "Task not found" });
  task.attachments = task.attachments.filter(
    (a) => a._id.toString() !== req.params.attachmentId,
  );
  await task.save();
  res.json({ task });
};
