import React from "react";
import CountUp from "react-countup";


const Counter = () => {
  return (
    <div
      className="py-24 bg-[#090229] px-24 
                 lg:flex lg:flex-row lg:gap-20 lg:space-x-2 lg:justify-center 
                 md:grid md:grid-cols-2 md:gap-24 md:justify-items-center md:px-24 
                 sm:grid sm:gap-10 sm:justify-items-center"
    >
      <div className="py-12 w-52 mb-8 bg-purple-950 rounded-md">
        <h1 className="font-medium text-6xl text-white text-center">
          <CountUp start={0} end={128} duration={2.75}></CountUp>
        </h1>
        <p className="text-white py-2 px-4 text-center">Clients</p>
      </div>
      <div className="py-12 w-52 0  mb-8 bg-purple-950 rounded-md">
        <h1 className="font-medium text-6xl text-white text-center">
          <CountUp start={0} end={3} duration={2.75}></CountUp>
        </h1>
        <p className="text-center text-white py-2 px-0">Years</p>
      </div>
      <div className="py-12 w-52 mb-8 bg-purple-950 rounded-md">
        <h1 className="font-medium text-6xl text-white text-center">
          <CountUp start={0} end={1754} duration={2.75}></CountUp>
        </h1>
        <p className="text-white text-center py-2 px-4">
          Vulnerabilities detected
        </p>
      </div>
      <div className=" py-12 w-52 mb-8 bg-purple-950 rounded-md">
        <h1 className="font-medium text-6xl text-white text-center">
          <CountUp start={0} end={1987} duration={2.75}></CountUp>
        </h1>
        <p className="text-white text-center py-2 px-4">Endpoints</p>
      </div>
    </div>
  );
};

export default Counter;
