"use client";

import { IPlanContext, IWorkout } from "@/types/workouts";
import { createContext, ReactNode, useContext, useState } from "react";

const PlanContext = createContext<IPlanContext | null>(null);

const PlanProvider = ({ children }: { children: ReactNode }) => {

  const [plan, setPlan] = useState<IWorkout[]>([]);
  
  const [saved, setSaved] = useState<IWorkout[]>([]);
  
  const sharedData = {
    plan,
    setPlan,
    saved,
    setSaved,
  };
  return (
    <PlanContext.Provider value={sharedData}>
      {children}
      </PlanContext.Provider>
  );
};

export default PlanProvider;

export const usePlanContext = () => {
  const context = useContext(PlanContext);
  if (!context) {
    throw new Error("usePlan must be used within a PlanProvider");
  }

  return context;
};
