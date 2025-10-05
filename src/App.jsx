import axios from "axios";
import { useEffect } from "react";
import One from "./One";
import Two from "./Two";
import Three from "./Three";
import Four from "./Four";

export default function App() {
  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/posts/1").then((res) => {
      console.log("Fetched data:", res.data);
    });
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="snap-y snap-mandatory h-screen overflow-y-scroll scroll-smooth  bg-gradient-to-br from-pink-200 via-pink-250 to-pink-300">
      {/* ===== PAGE 1 ===== */}
      <section
        id="page1"
        className="h-screen snap-start flex flex-col items-center justify-center text-white px-6 text-center
        transition-all duration-1000 ease-in-out"
      >
        <One />
        <button
          onClick={() => scrollTo("page2")}
          className="mt-10 px-8 py-3 bg-white text-pink-600 font-semibold rounded-xl shadow-md hover:bg-gray-200 active:scale-95 transition-transform"
        >
          Next ↓
        </button>
      </section>

      {/* ===== PAGE 2 ===== */}
      <section
        id="page2"
        className="h-screen snap-start flex flex-col items-center justify-center text-white px-6 text-center
        transition-all duration-1000 ease-in-out"
      >
        <Two />
       
        <button
          onClick={() => scrollTo("page3")}
          className="mt-10 px-8 py-3 bg-white text-pink-600 font-semibold rounded-xl shadow-md hover:bg-gray-200 active:scale-95 transition-transform"
        >
        Video ⬇️
        </button>
      </section>

      {/* ===== PAGE 3 ===== */}
      <section
        id="page3"
        className="h-screen snap-start flex flex-col items-center justify-center text-white px-6 text-center
        transition-all duration-1000 ease-in-out"
      >
        <Three />
        <button
          onClick={() => scrollTo("page4")}
          className="mt-10 px-8 py-3 bg-white text-pink-600 font-semibold rounded-xl shadow-md hover:bg-gray-200 active:scale-95 transition-transform"
        >
          ✉️Message
        </button>
      </section>

      {/* ===== PAGE 4 ===== */}
      <section
        id="page4"
        className="h-screen snap-start flex flex-col items-center justify-center text-white px-6 text-center
        transition-all duration-1000 ease-in-out"
      >
        <Four />
        <button
          onClick={() => scrollTo("page1")}
          className="mt-10 px-8 py-3 bg-white text-pink-600 font-semibold rounded-xl shadow-md hover:bg-gray-200 active:scale-95 transition-transform"
        >
          Back to Top ↑
        </button>
      </section>
    </div>
  );
}
