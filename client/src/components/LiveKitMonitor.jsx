import { useEffect } from "react";
import { useRoomContext } from "@livekit/components-react";
import { RoomEvent } from "livekit-client";

function LiveKitMonitor({ onCameraStateChange }) {
  const room = useRoomContext();

  useEffect(() => {
    if (!room) return;

    const updateState = () => {
      const publication =
        room.localParticipant.getTrackPublication("camera");

      const isOn =
        !!publication &&
        !publication.isMuted &&
        publication.track;

      console.log("Camera:", isOn ? "ON" : "OFF");

      onCameraStateChange?.(isOn);
    };

    updateState();

    room.on(RoomEvent.LocalTrackPublished, updateState);
    room.on(RoomEvent.LocalTrackUnpublished, updateState);
    room.on(RoomEvent.TrackMuted, updateState);
    room.on(RoomEvent.TrackUnmuted, updateState);

    return () => {
      room.off(RoomEvent.LocalTrackPublished, updateState);
      room.off(RoomEvent.LocalTrackUnpublished, updateState);
      room.off(RoomEvent.TrackMuted, updateState);
      room.off(RoomEvent.TrackUnmuted, updateState);
    };
  }, [room, onCameraStateChange]);

  return null;
}

export default LiveKitMonitor;