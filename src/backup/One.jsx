import React from "react";

const One = () => {
  return (
    <div className="  flex items-center justify-center">
      <div className="bg-white/30 backdrop-blur-xl border border-white/20 shadow-2xl rounded-2xl p-6 sm:p-8 max-w-sm w-full text-center">
        <h1 className="text-2xl font-semibold text-gray-800 mb-4">
          Hello!
        </h1>
        <p className="text-gray-700 ">
          This Contains a small message especially made for you,So please read it,lisen it and watch it carefully,it will not take much time,its automated Observed Stack App so it will be closed after the provied time,It is a Device Restriced App,Opening in Other Devices will not be opened
        </p>
        {/* <button className="mt-6 px-4 py-2 rounded-lg bg-pink-200/60 hover:bg-pink-300/60 transition">
          Close
        </button> */}
      </div>
    </div>
  );
};

export default One;
