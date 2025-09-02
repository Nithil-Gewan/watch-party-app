import mongoose from "mongoose";

const partySchema = new mongoose.Schema({
  host: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  videoPath: { type: String },
  youtubeLink: { type: String },
  inviteToken: { type: String, required: true },
  expiresAt: { type: Date, required: true },
  approvedUsers: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
});

export default mongoose.model("Party", partySchema);
