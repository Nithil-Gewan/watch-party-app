import React from "react";

export default function PartyControls({ socket, party }) {
  const endParty = () => {
    socket.emit("partyEnded", { partyId: party._id });
  };

  return (
    <div className="flex justify-between items-center mt-4">
      <button className="bg-red-600 px-4 py-2 rounded" onClick={endParty}>
        End Party
      </button>
    </div>
  );
}
