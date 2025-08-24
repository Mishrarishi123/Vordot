import React from 'react'

const Card = () => {
  return (
    <div>
      <div className="bg-[#1E103A] flex-col">
        <div className="py-12">
          <h5 className="text-slate-300 px-8 py-4">
            PENETRATION TESTING SERVICES
          </h5>
          <h1 className="text-3xl text-white px-8">
            External Network Penetration Testing
          </h1>
          <div className="text-white text-xs px-8 py-4 ">
            Today's cyber attackers move fast. Fast enough that 1-10-60 has
            become an
            <br />
            obsolete model for effective detection
          </div>
          <div className="px-8 py-4">
            <button className="border-2 py-1 px-4 border-[#612BD3] text-white text-sm lg:text-xl lg:px-20 lg:py-2  font-medium hover:text-white list-none overflow-hidden transform transition duration-150 hover:scale-105">
              Read More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Card