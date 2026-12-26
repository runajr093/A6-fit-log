"use client";

import { IWorkout } from "@/types/workouts";
import React, { createContext, ReactNode, useContext, useState } from "react";

interface IPlanContext {
  plan: IWorkout[];
  saved: IWorkout[];

  metrics: {
    completed: number;
    minutes: number;
    calories: number;
  };

  addToPlan: (workout: IWorkout) => void;
  removeFromPlan: (id: number) => void;
  saveForLater: (workout: IWorkout) => void;
  removeFromSaved: (id: number) => void;
  markAsDone: (workout: IWorkout) => void;
}

export const PlanContext = createContext<IPlanContext | undefined>(undefined);

const PlanProvider = ({ children }: { children: ReactNode }) => {
  const [plan, setPlan] = useState<IWorkout[]>([]);
  const [saved, setSaved] = useState<IWorkout[]>([]);

  const [metrics, setMetrics] = useState({
    completed: 0,
    minutes: 0,
    calories: 0,
  });

  // Add workout to today's plan
  const addToPlan = (workout: IWorkout) => {
    setPlan((prev) => {
      const alreadyAdded = prev.some((item) => item.id === workout.id);

      if (alreadyAdded) return prev;

      return [...prev, workout];
    });
  };

  // Remove workout from plan
  const removeFromPlan = (id: number) => {
    setPlan((prev) => prev.filter((item) => item.id !== id));
  };

  // Save workout for later
  const saveForLater = (workout: IWorkout) => {
    setSaved((prev) => {
      const alreadySaved = prev.some((item) => item.id === workout.id);

      if (alreadySaved) return prev;

      return [...prev, workout];
    });
  };

  // Remove workout from saved list
  const removeFromSaved = (id: number) => {
    setSaved((prev) => prev.filter((item) => item.id !== id));
  };

  // Mark workout as completed
  const markAsDone = (workout: IWorkout) => {
    setMetrics((prev) => ({
      completed: prev.completed + 1,
      minutes: prev.minutes + workout.duration,
      calories: prev.calories + workout.caloriesBurned,
    }));

    removeFromPlan(workout.id);
  };

  return (
    <PlanContext.Provider
      value={{
        plan,
        saved,
        metrics,
        addToPlan,
        removeFromPlan,
        saveForLater,
        removeFromSaved,
        markAsDone,
      }}
    >
      {children}
    </PlanContext.Provider>
  );
};


export const usePlan = () => {
  const context = useContext(PlanContext);

  if (!context) {
    throw new Error("usePlan must be used inside PlanProvider");
  }

  return context;
};

export default PlanProvider;