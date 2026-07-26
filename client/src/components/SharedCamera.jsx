import { useEffect, useRef } from "react";
import { useRoomContext } from "@livekit/components-react";
import { RoomEvent, Track } from "livekit-client";

function SharedCamera({ onVideoReady }) {
  const room = useRoomContext();

  const videoRef = useRef(null);

  useEffect(() => {
    if (!room) return;

    const attachCamera = async () => {
      try {
        const publication =
          room.localParticipant.getTrackPublication(
            Track.Source.Camera
          );

        if (!publication || !publication.track) {
          console.log("📷 Camera track not available");

          if (videoRef.current) {
            videoRef.current.pause();
            videoRef.current.srcObject = null;
          }

          return;
        }

        const mediaTrack =
          publication.track.mediaStreamTrack;

        if (!mediaTrack) return;

        const stream = new MediaStream([
          mediaTrack,
        ]);

        if (!videoRef.current) return;

        // Remove previous stream
        videoRef.current.pause();
        videoRef.current.srcObject = null;

        // Attach new stream
        videoRef.current.srcObject = stream;

        await videoRef.current.play();

        console.log("✅ Camera Attached");

        if (onVideoReady) {
          onVideoReady(videoRef.current);
        }
      } catch (err) {
        console.error(
          "SharedCamera Error:",
          err
        );
      }
    };

    // Initial attach
    attachCamera();

    // Camera ON
    room.on(
      RoomEvent.LocalTrackPublished,
      attachCamera
    );

    // Camera OFF
    room.on(
      RoomEvent.LocalTrackUnpublished,
      attachCamera
    );

    room.on(
      RoomEvent.TrackMuted,
      attachCamera
    );

    room.on(
      RoomEvent.TrackUnmuted,
      attachCamera
    );

    return () => {
      room.off(
        RoomEvent.LocalTrackPublished,
        attachCamera
      );

      room.off(
        RoomEvent.LocalTrackUnpublished,
        attachCamera
      );

      room.off(
        RoomEvent.TrackMuted,
        attachCamera
      );

      room.off(
        RoomEvent.TrackUnmuted,
        attachCamera
      );

      if (videoRef.current) {
        videoRef.current.pause();
        videoRef.current.srcObject = null;
      }
    };
  }, [room, onVideoReady]);

  return (
    <video
      ref={videoRef}
      autoPlay
      muted
      playsInline
      style={{ display: "none" }}
    />
  );
}

export default SharedCamera;