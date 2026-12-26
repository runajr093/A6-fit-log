export const instant = false;
import { DetialsPageButton } from "@/lib/button/DetailsPageButton";
import Image from "next/image";
import React from "react";

import { FaDumbbell } from "react-icons/fa";

import { IoTimeOutline } from "react-icons/io5";
import { MdOutlineStarBorder } from "react-icons/md";
import { PiFireSimpleLight } from "react-icons/pi";

const ExerciseDetailsPage = async ({
  params,
}: {
  params: Promise<{ exerciseId: number }>;
}) => {
  const { exerciseId } = await params;
  const res = await fetch(
    `https://api.abcz.workers.dev/api/fitlog/${exerciseId}`,
    { cache: "force-cache" },
  );
  const workout = await res.json();

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Image + Workout Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 items-stretch bg-[#151515] border border-gray-800 rounded-3xl overflow-hidden shadow-xl">
        {/* Left Side - Image */}
        <div className="relative min-h-[400px] md:min-h-full">
          <Image
            src={workout.image}
            alt={workout.name}
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Right Side - Details */}
        <div className="p-6 md:p-10">
          {/* Workout Name */}
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
            {workout.name}
          </h1>

          {/* Description */}
          <p className="text-gray-400 leading-relaxed mb-6">
            {workout.description}
          </p>

          {/* Muscle Groups */}
          <div className="flex flex-wrap gap-2 mb-6">
            {workout.muscleGroups.map((muscle: [], index: number) => (
              <span
                key={index}
                className="px-4 py-2 rounded-full bg-lime-300 text-black text-sm font-semibold"
              >
                {muscle}
              </span>
            ))}
          </div>

          
          
            {/* data table */}
          <div className="rounded-xl border mb-6 border-gray-800 overflow-hidden">
            {[
              { label: "EQUIPMENT", value: workout.equipment },
              { label: "DIFFICULTY", value: workout.difficulty },
              { label: "SETS", value: workout.sets },
              { label: "REPS", value: workout.reps },
              { label: "DURATION", value: `${workout.duration} min` },
              { label: "CALORIES", value: `${workout.caloriesBurned} kcal` },
              { label: "RATING", value: workout.rating },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between border-b border-gray-800 px-4 py-3 last:border-b-0"
              >
                <span className="text-xs font-semibold text-gray-400">
                  {item.label}
                </span>

                <span className="text-sm text-gray-200">{item.value}</span>
              </div>
            ))}
          </div>

          {/* Instructions */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <h2 className="text-2xl font-bold text-white">Instructions </h2>
            </div>

            <div className="space-y-4">
              {workout.instructions.map((instruction: [], index: number) => (
                <p key={index}>
                  <p className="text-gray-300 leading-relaxed">
                    {" "}
                    {index + 1}. {instruction}
                  </p>
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Buttons - Outside Main Card */}
      <div className="flex flex-col sm:flex-row justify-end gap-4 mt-6">
        <DetialsPageButton workout={workout}></DetialsPageButton>
      </div>
    </div>
  );
};

export default ExerciseDetailsPage;
