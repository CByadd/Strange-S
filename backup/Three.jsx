import React, { useRef, useEffect } from "react";

const Three = () => {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;

    const handlePlay = async () => {
      try {
        // When user clicks play, request fullscreen automatically
        if (video.requestFullscreen) await video.requestFullscreen();
        else if (video.webkitRequestFullscreen) await video.webkitRequestFullscreen();
        else if (video.msRequestFullscreen) await video.msRequestFullscreen();
      } catch (err) {
        console.warn("Fullscreen request failed:", err);
      }
    };

    video.addEventListener("play", handlePlay);
    return () => video.removeEventListener("play", handlePlay);
  }, []);

  return (
    <div
      className=""
      onContextMenu={(e) => e.preventDefault()}
    >
      <div className="w-full max-w-sm p-5 sm:p-6 rounded-2xl bg-white/40 backdrop-blur-md shadow-xl border border-white/20">
        <h2 className="text-lg font-semibold mb-4 text-gray-700 text-center">
          🎬 Fullscreen Video Player
        </h2>

        <video
          ref={videoRef}
          src="https://res.cloudinary.com/dvmuf6jfj/video/upload/v1759683713/Portfolio/1005_1_1_ypgmqj.mp4"
          controls
          controlsList="nodownload noremoteplayback"
          disablePictureInPicture
          className="rounded-xl w-full max-w-xs cursor-pointer"
          preload="none"
        />
        <p className="text-sm mt-3 text-gray-500 text-center">
          Tap play — video will open fullscreen.
        </p>
      </div>
    </div>
  );
};

export default Three;
