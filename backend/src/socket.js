import Party from "./models/Party.js";
import Chat from "./models/Chat.js";

export const registerSocket = (io) => {
  io.on("connection", (socket) => {
    console.log("New socket connected:", socket.id);

    // Join party room
    socket.on("joinParty", async ({ partyId, userId }) => {
      socket.join(partyId);
      io.to(partyId).emit("userJoined", { userId });
    });

    // Host approves/rejects user
    socket.on("approveUser", ({ partyId, userId }) => {
      io.to(partyId).emit("userApproved", { userId });
    });
    socket.on("rejectUser", ({ partyId, userId }) => {
      io.to(partyId).emit("userRejected", { userId });
    });

    // Handle chat messages
    socket.on("sendMessage", async ({ partyId, userId, username, message }) => {
      const chat = await Chat.create({ party: partyId, user: userId, message });
      const populatedChat = await chat.populate("user", "username");

      io.to(partyId).emit("newMessage", { chat: populatedChat });
    });

    // Sync video events
    socket.on("videoEvent", ({ partyId, event }) => {
      io.to(partyId).emit("videoEvent", event);
    });

    socket.on("disconnect", () => {
      console.log("Socket disconnected:", socket.id);
    });
  });

  // Cleanup expired parties every minute
  setInterval(async () => {
    const now = new Date();
    const expiredParties = await Party.find({ expiresAt: { $lt: now } });

    for (const party of expiredParties) {
      await Chat.deleteMany({ party: party._id });
      if (party.videoPath) {
        import("fs").then(fs => {
          fs.unlink(`.${party.videoPath}`, (err) => {
            if (err) console.error("Error deleting file:", err);
          });
        });
      }
      await Party.deleteOne({ _id: party._id });
      io.to(party._id.toString()).emit("partyEnded");
    }
  }, 60 * 1000);
};
