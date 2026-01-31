const Content = require("../models/Content");

exports.createContent = async (req, res) => {
  const content = await Content.create({
    ...req.body,
    author: req.user.id,
  });
  res.status(201).json(content);
};

exports.getContents = async (req, res) => {
  const contents = await Content.find().populate("author", "name");
  res.json(contents);
};

exports.updateContent = async (req, res) => {
  const content = await Content.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(content);
};

exports.deleteContent = async (req, res) => {
  await Content.findByIdAndDelete(req.params.id);
  res.json({ message: "Content deleted" });
};
