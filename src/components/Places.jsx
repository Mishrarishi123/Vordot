import React from 'react'

const Places = () => {
  return (
    <div>
      <div className="lg:px-12 lg:flex lg:gap-x-40 lg:flex-row flex flex-col">
        <div className="lg:py-14">
          <h1 className="text-white py-4">OFFICES</h1>
          <p className="text-white font-thin text-xs lg:text-xl">
            Tallinn,Estonia
            <br />
            Kyiv, Ukraine
          </p>
        </div>

        <div className="lg:py-14 py-3">
          <h1 className="text-white py-4">GROGRAPHY</h1>
          <p className="text-white font-thin text-xs lg:text-xl">
            We've been with compaines from US,
            <br />
            Canada, Germany, China, UAE, UK, Switzerland
            <br />
            and many others.
          </p>
        </div>
        <div className="lg:py-14">
          <h1 className="text-white py-4">CONTACTS</h1>
          <p className="text-white text-xs lg:text-xl">
            +000 000 0000
            <br />
            info@voldt.com
          </p>
        </div>
      </div>
    </div>
  );
}

export default Places