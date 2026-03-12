const Message = require("../models/Message");

exports.sendMessage = async (req, res) => {
  try {
    const message = new Message({ ...req.body, senderId: req.user._id });
    await message.save();
    res.status(201).json(message);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

exports.getMessages = async (req, res) => {
  try {
    const filter = { $or: [{ senderId: req.user._id }, { recipientId: req.user._id }] };
    if (req.query.recipientId) filter.recipientId = req.query.recipientId;

    const messages = await Message.find(filter)
      .populate("senderId", "name")
      .populate("recipientId", "name")
      .sort({ createdAt: -1 });
    res.json(messages);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

exports.markRead = async (req, res) => {
  try {
    const message = await Message.findByIdAndUpdate(req.params.id, { read: true }, { new: true });
    res.json(message);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
};
