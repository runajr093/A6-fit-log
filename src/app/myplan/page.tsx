

import React, { Suspense } from 'react';
import { getAllWorkout } from '../../lib/api';
import MyPlanFunc from '@/components/MyPlan';
import { IWorkout } from '@/types/workouts';

const MyPlan = ({getAllWorkoutData}:{getAllWorkoutData:IWorkout[]}) => {
  
    return (
        <div>
        <h1 className='text-3xl'>My Plan</h1>
        <p className='text-gray-400'>Cap of five lifts for today.Finish them,then load  more.</p>
        <MyPlanFunc getAllWorkoutData={getAllWorkoutData}></MyPlanFunc>
        </div>
    );
};





const MyPlanPage = async () => {
     const getAllWorkoutData = await getAllWorkout()
     
     
    return (
        <div>
            <Suspense fallback={<p>loading...</p>}>
            <MyPlan getAllWorkoutData={getAllWorkoutData} ></MyPlan>
            </Suspense>
        </div>
    );
};

export default MyPlanPage;