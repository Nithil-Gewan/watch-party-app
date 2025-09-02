import Party from "../models/Party.js";
import { v4 as uuidv4 } from "uuid";
import fs from "fs";

export const createParty = async (req, res) => {
  try {
    const { youtubeLink, duration } = req.body;
    const filePath = req.file ? `/uploads/${req.file.filename}` : null;

    const party = await Party.create({
      host: req.user._id,
      videoPath: filePath,
      youtubeLink,
      inviteToken: uuidv4(),
      expiresAt: new Date(Date.now() + duration * 60000),
    });

    res.json({ inviteLink: `/party/${party.inviteToken}` });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const joinParty = async (req, res) => {
  try {
    const { token } = req.params;
    const party = await Party.findOne({ inviteToken: token }).populate("host");

    if (!party || new Date() > party.expiresAt)
      return res.status(400).json({ message: "Party expired or not found" });

    res.json(party);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const streamVideo = async (req, res) => {
  const { filename } = req.params;
  const path = `uploads/${filename}`;
  const stat = fs.statSync(path);
  const fileSize = stat.size;
  const range = req.headers.range;

  if (range) {
    const parts = range.replace(/bytes=/, "").split("-");
    const start = parseInt(parts[0], 10);
    const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;

    const chunksize = end - start + 1;
    const file = fs.createReadStream(path, { start, end });
    res.writeHead(206, {
      "Content-Range": `bytes ${start}-${end}/${fileSize}`,
      "Accept-Ranges": "bytes",
      "Content-Length": chunksize,
      "Content-Type": "video/mp4",
    });
    file.pipe(res);
  } else {
    res.writeHead(200, {
      "Content-Length": fileSize,
      "Content-Type": "video/mp4",
    });
    fs.createReadStream(path).pipe(res);
  }
};
