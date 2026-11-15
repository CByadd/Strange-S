import React, { useState, useRef } from "react";

const Two = () => {
  const [audioUrl, setAudioUrl] = useState("");
  const audioRef = useRef(null);

  React.useEffect(() => {
    // Example Cloudinary URL (replace with yours)
    const cloudinaryAudio =
      "https://res.cloudinary.com/dvmuf6jfj/video/upload/v1759673963/Portfolio/ss_nbd5oc.mp3";
    setAudioUrl(cloudinaryAudio);
  }, []);

  // Disable right-click
  const handleContextMenu = (e) => e.preventDefault();

  return (
    <div
      className=""
      onContextMenu={handleContextMenu}
    >
      <div className="w-full max-w-sm p-5 sm:p-6 rounded-2xl shadow-xl bg-white/40 backdrop-blur-md border border-white/20">
        <h2 className="text-lg font-semibold mb-4 text-gray-700">
          🎧 Now Playing  |  ⚠️ Wear Earbuds
        </h2>
        <p className="text-sm mt-3 text-gray-500">
              
            </p>

        {audioUrl ? (
          <div className="flex flex-col items-center">
            <audio
              ref={audioRef}
              src={audioUrl}
              controls
              controlsList="nodownload noplaybackrate"
              className="w-full max-w-xs"
              preload="none"
            />
            <p className="text-sm mt-3 text-gray-500">
              Cloud-based streaming (download disabled)
            </p>
            
          </div>
        ) : (
          <p>Loading audio...</p>
        )}
      </div>
    </div>
  );
};

export default Two;
