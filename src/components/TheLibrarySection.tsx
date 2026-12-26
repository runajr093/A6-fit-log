import { IWorkout } from "@/types/workouts";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { IoTimeOutline } from "react-icons/io5";
import { MdOutlineStarBorder } from "react-icons/md";
import { PiFireSimpleLight } from "react-icons/pi";

const TheLibrarySection = ({ workoutsData }: { workoutsData: IWorkout[] }) => {
  console.log("workoutdat", workoutsData);

  return (
    <div className="container mx-auto">
      <div>
        <h1 className="text-3xl font-bold mt-10">THE LIBRARY</h1>
        <p className="text-gray-400 mb-6">
          Twelve lifts covering every major muscle group.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {workoutsData.map((data: IWorkout) => (
          <Link key={data.id} href={`/exercise/${data.id}`}>
            <div className="card bg-base-100 shadow-sm pt-2  border-amber-500 cursor-pointer hover:shadow-lg transition-all">
              <figure>
                <Image className="rounded-md aspect-3/2"
                  width={480}
                  height={300}
                  src={data.image}
                  alt={data.name}
                />
              </figure>

              <div className="card-body">
                <h2 className="card-title">
                  {data.muscleGroups.map((m, index) => (
                    <div
                      key={index}
                      className="badge badge-secondary bg-lime-300 border-none text-black"
                    >
                      {m}
                    </div>
                  ))}
                </h2>

                <h2 className="font-bold text-2xl">{data.name}</h2>
                <p>{data.equipment}</p>

                <hr className="text-gray-700" />

                <div className="flex gap-6">
                  <div className="flex items-center gap-1">
                    <IoTimeOutline /> {data.duration} min
                  </div>

                  <div className="flex items-center gap-1">
                    <PiFireSimpleLight /> {data.caloriesBurned} Kcal
                  </div>

                  <div className="flex items-center gap-1">
                    <MdOutlineStarBorder /> {data.rating}
                  </div>
                </div>

                <div className="card-actions justify-end"></div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default TheLibrarySection;