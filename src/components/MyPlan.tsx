"use client";
export const instant = false;

import { usePlanContext } from "@/context/PlanContext";
import { IWorkout } from "@/types/workouts";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { toast } from "react-hot-toast";

const MyPlanFunc = ({
  getAllWorkoutData,
}: {
  getAllWorkoutData: IWorkout[];
}) => {
  const { plan, saved, setPlan, setSaved } = usePlanContext();

  const planData = getAllWorkoutData.filter((data) =>
    plan.some((item) => String(item.id) === String(data.id)),
  );

  const savedData = getAllWorkoutData.filter((data) =>
    saved.some((item) => String(item.id) === String(data.id)),
  );

  const [activeTab, setActiveTab] = useState<"plan" | "saved">("plan");

  const [sortBy, setSortBy] = useState<"duration" | "calories" | "rating">(
    "duration",
  );

  const [orderedID, setOrderedId] = useState<number[]>([]);

  const currentList = activeTab === "plan" ? plan : saved;

  const sortedList = [...currentList].sort((a, b) => {
    if (sortBy === "duration") return a.duration - b.duration;
    if (sortBy === "calories") return a.caloriesBurned - b.caloriesBurned;
    if (sortBy === "rating") return a.rating - b.rating;

    return 0;
  });

  const totalItem = currentList.length;

  const totalCalories = currentList.reduce(
    (sum, item) => sum + item.caloriesBurned,
    0,
  );

  const totalDuration = currentList.reduce(
    (sum, item) => sum + item.duration,
    0,
  );

  const handleRemove = (id: number) => {
    if (activeTab === "plan") {
      setPlan((prev) => prev.filter((item) => item.id !== id));
    } else {
      setSaved((prev) => prev.filter((item) => item.id !== id));
    }

    toast("removed");
  };

  const handleMarkOrdered = (id: number) => {
    if (!orderedID.includes(id)) {
      setOrderedId((prev) => [...prev, id]);
    }

    toast("ordered");
  };

  const renderTabContent = () => {
    if (sortedList.length === 0) {
      return (
        <>
         <div className="my-40 text-center">
           <h2 className="text-3xl mb-3" >Nothing here yet</h2>
           <p className=" text-gray-400">Browse the library and add a lift to get today moving</p>
           
        <Link href="/" ><button className="btn text-black font-semibold bg-lime-400 mt-6 rounded-2xl">Go to worksout</button></Link>
       
         </div>
        </>
      );
    }

    return (
      <div>
        {sortedList.map((item) => {
          const isOredered =
            activeTab === "plan" && orderedID.includes(item.id);

          return (
            <div
              key={item.id}
              className={`flex items-center justify-between gap-4 bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-all duration-300 ${
                isOredered ? "opacity-50" : "opacity-100"
              }`}
            >
              {/* Left Side */}
              <div className="flex items-center gap-4 min-w-0">
                {/* Image */}
                <div className="relative w-24 h-24 shrink-0 rounded-lg overflow-hidden bg-slate-100">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Product Details */}
                <div className="space-y-1 min-w-0">
                  <h2 className="font-bold text-slate-800 text-base truncate">
                    {item.name}
                  </h2>

                  <p className="text-sm text-slate-500">
                    Duration:{" "}
                    <span className="font-semibold text-slate-800">
                      {item.duration} hours
                    </span>
                  </p>

                  <p className="text-sm text-slate-500">
                    Calories: {item.caloriesBurned} Kcal
                  </p>

                  <p className="text-sm text-amber-500 font-semibold">
                    ★ {item.rating}
                  </p>
                </div>
              </div>

              {/* Right Side Buttons */}
              <div className="flex items-center gap-2 self-end sm:self-center">
                {activeTab === "plan" && (
                  <button
                    onClick={() => handleMarkOrdered(item.id)}
                    className="btn btn-success btn-sm"
                  >
                    {isOredered ? "ordered" : "order"}
                  </button>
                )}

                <button
                  onClick={() => handleRemove(item.id)}
                  className="btn btn-error btn-outline btn-sm"
                >
                  Remove
                </button>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="container mx-auto flex flex-col gap-2">
      <div className="stats shadow">
        <div className="stat place-items-center">
          <div className="stat-title">Exercise</div>
          <div className="stat-value">{totalItem}</div>
        </div>

        <div className="stat place-items-center">
          <div className="stat-title">Minutes</div>
          <div className="stat-value text-secondary">{totalDuration}</div>
        </div>

        <div className="stat place-items-center">
          <div className="stat-title">Calories</div>
          <div className="stat-value">{totalCalories}</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs tabs-lift">
        <input
          type="radio"
          name="my_tabs_3"
          className="tab"
          aria-label="Today's Plan"
          checked={activeTab === "plan"}
          onChange={() => setActiveTab("plan")}
        />

        <div className="tab-content bg-base-100 border-base-300 p-6">
          {activeTab === "plan" && renderTabContent()}
        </div>

        <input
          type="radio"
          name="my_tabs_3"
          className="tab"
          aria-label="Saved"
          checked={activeTab === "saved"}
          onChange={() => setActiveTab("saved")}
        />

        <div className="tab-content bg-base-100 border-base-300 p-6">
          {activeTab === "saved" && renderTabContent()}
        </div>

        <select
          value={sortBy}
          onChange={(e) =>
            setSortBy(e.target.value as "duration" | "calories" | "rating")
          }
          className="select ms-auto"
        >
          <option disabled value="">
            Sort By
          </option>
          <option value="duration">Duration</option>
          <option value="calories">Calories</option>
          <option value="rating">Rating</option>
        </select>
      </div>
    </div>
  );
};

export default MyPlanFunc;
