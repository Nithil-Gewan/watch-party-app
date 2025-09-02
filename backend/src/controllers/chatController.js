import Chat from "../models/Chat.js";

export const getChats = async (req, res) => {
  try {
    const { partyId } = req.params;
    const chats = await Chat.find({ party: partyId }).populate("user", "username");
    res.json(chats);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const addChat = async (req, res) => {
  try {
    const { partyId } = req.params;
    const { message } = req.body;

    const chat = await Chat.create({
      party: partyId,
      user: req.user._id,
      message,
    });

    res.json(chat);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
