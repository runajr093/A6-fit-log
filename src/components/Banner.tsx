import Image from "next/image";
import React from "react";
import banner from "@/assets/banner.png";

const Banner = () => {
  return (
    <div className="container mx-auto hero bg-base-200 py-10 rounded-2xl bg-gray-900">
      <div className="hero-content flex-col lg:flex-row-reverse gap-30">
        <Image
          alt="Banner"
          src={banner}
          width="300"
          height="300"
          className="max-w-sm rounded-lg shadow-2xl"
        />
        <div>
          <h4 className="text-lime-400 mb-6">WORKOUT LIBRARY</h4>
          <h1 className="text-5xl font-bold">
            TRAIN WITH INTENT. LOG <br></br>
            EVERY SET.
          </h1>
          <p className="py-6">
            FitLog is a dark, no-nonsense gym companion: pick a lift, lock it
            into today&apos;s plan, and watch the week&apos;s work add up.
          </p>
          <button className="btn text-black font-semibold bg-lime-400">BROWSE WORKOUTS</button>
        </div>
      </div>
    </div>
  );
};

export default Banner;
