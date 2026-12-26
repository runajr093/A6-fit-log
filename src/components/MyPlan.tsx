import React from "react";

const MyPlan = () => {
  return (
    <div className="container mx-auto flex flex-col gap-2">
      <div className="stats shadow">
        <div className="stat place-items-center">
          <div className="stat-title">Exercise</div>
          <div className="stat-value">31K</div>
          
        </div>

        <div className="stat place-items-center">
          <div className="stat-title">Minutes</div>
          <div className="stat-value text-secondary">4,200</div>
          
        </div>

        <div className="stat place-items-center">
          <div className="stat-title">Calories</div>
          <div className="stat-value">1,200</div>
         
        </div>
      </div>
      {/* name of each tab group should be unique */}
      <div className="tabs tabs-lift">
        <input
          type="radio"
          name="my_tabs_3"
          className="tab"
          aria-label="Today's Plan"
        />
        <div className="tab-content bg-base-100 border-base-300 p-6">
          Tab content 1
        </div>

        <input
          type="radio"
          name="my_tabs_3"
          className="tab"
          aria-label="Saved"
          defaultChecked
        />
        <div className="tab-content bg-base-100 border-base-300 p-6">
          Tab content 2
        </div>

        
        
        <select defaultValue="Pick a color" className="select ms-auto">
        <option disabled={true}>Sort By</option>
        <option value={'duration'}>Duration</option>
        <option value={'calories'}>Calories</option>
        <option value={'rating'}>Rating</option>
      </select>
      </div>
      
    </div>
  );
};

export default MyPlan;
