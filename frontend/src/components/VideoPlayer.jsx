import React, { useRef, useEffect } from "react";

export default function VideoPlayer({ party, socket }) {
  const videoRef = useRef();

  useEffect(() => {
    if (!socket) return;

    socket.on("videoEvent", (event) => {
      if (!videoRef.current) return;
      if (event.type === "play") videoRef.current.play();
      if (event.type === "pause") videoRef.current.pause();
      if (event.type === "seek") videoRef.current.currentTime = event.time;
    });

    return () => socket.off("videoEvent");
  }, [socket]);

  const handlePlay = () => socket.emit("videoEvent", { partyId: party._id, event: { type: "play" } });
  const handlePause = () => socket.emit("videoEvent", { partyId: party._id, event: { type: "pause" } });
  const handleSeek = () => socket.emit("videoEvent", { partyId: party._id, event: { type: "seek", time: videoRef.current.currentTime } });

  if (party.youtubeLink) {
    return (
      <iframe
        width="100%"
        height="500px"
        src={`https://www.youtube.com/embed/${party.youtubeLink.split("v=")[1]}?enablejsapi=1`}
        title="YouTube video"
        allowFullScreen
      />
    );
  }

  return (
    <video
      ref={videoRef}
      width="100%"
      height="500px"
      controls
      onPlay={handlePlay}
      onPause={handlePause}
      onSeeked={handleSeek}
    >
      <source src={`http://localhost:5000${party.videoPath}`} type="video/mp4" />
      Your browser does not support the video tag.
    </video>
  );
}
