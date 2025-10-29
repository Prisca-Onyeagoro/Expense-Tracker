import React from "react";
import Calender from "./Calender";

const Hero = () => {
  return (
    <div className="flex justify-center">
      <div className="px-4 mt-7">
        <div className="">
          <h1 className="font-light text-white">
            Track your daily expenses and manage your budget.
          </h1>
        </div>

        <Calender />
      </div>
    </div>
  );
};

export default Hero;
