import axios from "axios";
import { useEffect, useState } from "react";
import One from "./One";
import Two from "./Two";
import Three from "./Three";
import Four from "./Four";
import Player from "./Player";

export default function App() {
  const [isSamsung, setIsSamsung] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const data = false;

useEffect(() => {
  // Check if the device is Samsung
  const userAgent = navigator.userAgent.toLowerCase();
  const isSamsung = userAgent.includes("samsung") || userAgent.includes("sm-");

  console.log(userAgent);

  if (isSamsung) {
    setIsSamsung(true);
  }



    // Example API request
    axios.get("https://jsonplaceholder.typicode.com/posts/1").then((res) => {
      console.log("Fetched data:", res.data);
    });
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

// if (!isSamsung) {
//   return (
//     <div className="h-screen flex items-center justify-center bg-gradient-to-br from-pink-200 via-pink-300 to-pink-400">
//       <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-xl p-12 text-center max-w-md mx-4 animate-fadeIn">
//         <div className="text-6xl mb-6">🚫</div>
//         <h1 className="text-3xl font-extrabold text-pink-700 mb-4">
//           Restricted Area
//         </h1>
//         <p className="text-pink-800 text-lg mb-6">
//           Sorry! This app is not made for you.
//         </p>
//         <button
//           onClick={() => window.location.reload()}
//           className="px-6 py-3 bg-pink-600 text-white font-semibold rounded-full shadow-md hover:bg-pink-700 transition-colors active:scale-95"
//         >
//           Retry
//         </button>
//       </div>
//     </div>
//   );


// }


if (data) {
  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-pink-200 via-pink-300 to-pink-400">
      <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-xl p-12 text-center max-w-md mx-4 animate-fadeIn">
        <div className="text-6xl mb-6">🚫</div>
        <h1 className="text-3xl font-extrabold text-pink-700 mb-4">
          Restricted Area
        </h1>
        <p className="text-pink-800 text-sm mb-6">
          {/* Come back later After 06-10-2025<span className="text-blue-700 ml-1">10:00 PM</span> */}
        </p>
      
      </div>
    </div>
  );


}



  // both views stay mounted — swapping unmounts the <audio> and restarts every animation
  return (
    <>
      <div hidden={showMessage}>
        <Player onOpenMessage={() => setShowMessage(true)} />
      </div>

      <div
        hidden={!showMessage}
        className="snap-y snap-mandatory h-[100dvh] overflow-y-scroll scroll-smooth bg-gradient-to-br from-pink-200 via-pink-250 to-pink-300"
      >
      {/* ===== PAGE 1 ===== */}
      <section
        id="page1"
        className="h-[100dvh] snap-start flex flex-col items-center justify-center text-white px-4 sm:px-6 text-center transition-all duration-1000 ease-in-out"
      >
        <One />
        <button
          onClick={() => scrollTo("page4")}
          className="mt-10 px-8 py-3 bg-white text-pink-600 font-semibold rounded-xl shadow-md hover:bg-gray-200 active:scale-95 transition-transform"
        >
          Message ↓
        </button>
      </section>

         {/* ===== PAGE 4 ===== */}
      <section
        id="page4"
        className="h-auto snap-start flex flex-col items-center justify-center text-white px-4 sm:px-6 text-center transition-all duration-1000 ease-in-out overflow-hidden"
      >
        <Four />
        <button
          onClick={() => scrollTo("page2")}
          className="mt-10  mb-10 px-8 py-3 bg-white text-pink-600 font-semibold rounded-xl shadow-md hover:bg-gray-200 active:scale-95 transition-transform"
        >
           Next ↓
        </button>
      </section>

      {/* ===== PAGE 2 ===== */}
      <section
        id="page2"
        className="h-[100dvh] snap-start flex flex-col items-center justify-center text-white px-4 sm:px-6 text-center transition-all duration-1000 ease-in-out"
      >
        <Two />
        <button
          onClick={() => scrollTo("page3")}
          className="mt-10 px-8 py-3 bg-white text-pink-600 font-semibold rounded-xl shadow-md hover:bg-gray-200 active:scale-95 transition-transform"
        >
          Video ↓
        </button>
      </section>

    

      {/* ===== PAGE 3 ===== */}
      <section
        id="page3"
        className="h-[100dvh] snap-start flex flex-col items-center justify-center text-white px-4 sm:px-6 text-center transition-all duration-1000 ease-in-out"
      >
        <Three />
        <button
          onClick={() => setShowMessage(false)}
          className="mt-10 px-8 py-3 bg-white text-pink-600 font-semibold rounded-xl shadow-md hover:bg-gray-200 active:scale-95 transition-transform"
        >
        ← Back to Player
        </button>
      </section>
      </div>
    </>
  );
}
