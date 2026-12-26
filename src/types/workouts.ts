import React from "react";

export interface IWorkout {
    id: number;
    name: string;
    image: string;
    muscleGroups: string[];
    equipment: string;
    difficulty: string;
    duration: number;
    caloriesBurned: number;
    sets: number;
    reps: string;
    rating: number;
    description: string;
    instructions: string[];
}

export interface IPlanContext {
    plan : IWorkout[];
    saved : IWorkout[];
    setPlan : React.Dispatch<React.SetStateAction<IWorkout[]>>;
    setSaved : React.Dispatch<React.SetStateAction<IWorkout[]>>
}