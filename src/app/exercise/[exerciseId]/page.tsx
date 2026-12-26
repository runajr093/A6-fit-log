import Image from 'next/image';
import React from 'react';
import { FaDumbbell } from 'react-icons/fa';
import { FiBookmark, FiPlus } from 'react-icons/fi';
import { IoTimeOutline } from 'react-icons/io5';
import { MdOutlineStarBorder } from 'react-icons/md';
import { PiFireSimpleLight } from 'react-icons/pi';

const ExerciseDetailsPage = async ({params}:{params:Promise<{exerciseId}>}) => {
const {exerciseId} = await params;
const res = await fetch(`https://api.abcz.workers.dev/api/fitlog/${exerciseId}`)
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
            {workout.muscleGroups.map((muscle, index) => (
              <span
                key={index}
                className="px-4 py-2 rounded-full bg-lime-300 text-black text-sm font-semibold"
              >
                {muscle}
              </span>
            ))}
          </div>

          {/* Workout Information */}
          <div className="flex flex-wrap gap-6 mb-6 text-gray-300">

            <div className="flex items-center gap-2">
              <IoTimeOutline className="text-lime-400 text-xl" />
              {workout.duration} min
            </div>

            <div className="flex items-center gap-2">
              <PiFireSimpleLight className="text-lime-400 text-xl" />
              {workout.caloriesBurned} Kcal
            </div>

            <div className="flex items-center gap-2">
              <MdOutlineStarBorder className="text-lime-400 text-xl" />
              {workout.rating}
            </div>

          </div>

          {/* Equipment, Difficulty, Sets */}
          <div className="grid grid-cols-3 gap-3 mb-8">

            <div className="bg-[#202020] p-4 rounded-xl">
              <h3 className="text-xs text-gray-500 font-bold mb-2">
                EQUIPMENT
              </h3>
              <p className="text-white text-sm font-semibold">
                {workout.equipment}
              </p>
            </div>

            <div className="bg-[#202020] p-4 rounded-xl">
              <h3 className="text-xs text-gray-500 font-bold mb-2">
                DIFFICULTY
              </h3>
              <p className="text-lime-400 text-sm font-semibold">
                {workout.difficulty}
              </p>
            </div>

            <div className="bg-[#202020] p-4 rounded-xl">
              <h3 className="text-xs text-gray-500 font-bold mb-2">
                SETS
              </h3>
              <p className="text-white text-sm font-semibold">
                {workout.sets} Sets
              </p>
            </div>

          </div>

          {/* Instructions */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <FaDumbbell className="text-lime-400 text-xl" />
              <h2 className="text-2xl font-bold text-white">
                How to Perform
              </h2>
            </div>

            <div className="space-y-4">
              {workout.instructions.map((instruction, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 bg-[#202020] p-4 rounded-xl"
                >
                  <span className="w-8 h-8 shrink-0 flex items-center justify-center rounded-full bg-lime-300 text-black font-bold">
                    {index + 1}
                  </span>

                  <p className="text-gray-300 leading-relaxed">
                    {instruction}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Buttons - Outside Main Card */}
      <div className="flex flex-col sm:flex-row justify-end gap-4 mt-6">

        <button className="flex items-center justify-center gap-2 bg-lime-300 hover:bg-lime-400 text-black font-bold px-6 py-4 rounded-xl transition-all">
          <FiPlus className="text-xl" />
          Add to Today's Plan
        </button>

        <button className="flex items-center justify-center gap-2 border border-gray-600 hover:border-lime-400 hover:text-lime-400 text-white font-bold px-6 py-4 rounded-xl transition-all">
          <FiBookmark className="text-xl" />
          Save for Later
        </button>

      </div>

    </div>);
};

export default ExerciseDetailsPage;