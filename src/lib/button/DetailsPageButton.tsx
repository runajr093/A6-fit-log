"use client";

import { IWorkout } from "@/types/workouts";
import React from "react";
import { toast } from "react-hot-toast";
import { FiBookmark, FiPlus } from "react-icons/fi";
import { usePlanContext } from "../../context/PlanContext";

export const DetialsPageButton = ({ workout }: { workout: IWorkout }) => {
  
  const { plan, setPlan,saved, setSaved  } = usePlanContext();
  
  const isPlanFull = plan.length >= 5;
  const alreadyInPlan = plan.some((item) => item.id === workout.id);
  
  const alreadyInSaved = saved.some((item) => item.id === workout.id);
  

  const handleTodayPlan = () => {
    if (alreadyInPlan) {
      toast.error("already in plan");
      return;
    }
    if (isPlanFull) {
      toast.success(`Added to today's plan ful! 💪`);
      return;
    }

    
    setPlan((prev) => [...prev, workout]);
   

    toast.success(`Added to today's plan! 💪`);
  };

  const handleSavedPlan = () => {

    if (alreadyInSaved){
      toast.error("Already in Saved");
      return;
    }
       setSaved((prev) => [...prev, workout]);
       console.log("Workout:", workout);
console.log("ID:", workout?.id);
console.log("Keys:", Object.keys(workout ?? {}));
console.log("Type:", typeof workout);
    toast.success(`Added to Saved! 💪`);
  };
  return (
    <div className="flex flex-col sm:flex-row gap-4 mt-8">
      <button
      disabled={alreadyInPlan}
        onClick={() => handleTodayPlan()}
        className="flex items-center justify-center gap-2 bg-lime-300 hover:bg-lime-400 text-black font-bold px-6 py-4 rounded-xl transition-all"
      >
        <FiPlus className="text-xl" />
        Add to Today&apos;s Plan
      </button>

      <button
        onClick={() => handleSavedPlan()}
        className="flex items-center justify-center gap-2 border border-gray-600 hover:border-lime-400 hover:text-lime-400 text-white font-bold px-6 py-4 rounded-xl transition-all"
      >
        <FiBookmark className="text-xl" />
        Save for Later
      </button>
    </div>
  );
};


