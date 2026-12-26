import MyPlan from '@/components/MyPlan';
import React from 'react';

const MyPlanPage = () => {
    return (
        <div>
        <h1 className='text-3xl'>My Plan</h1>
        <p className='text-gray-400'>Cap of five lifts for today.Finish them,then load  more.</p>
        <MyPlan></MyPlan>
        </div>
    );
};

export default MyPlanPage;