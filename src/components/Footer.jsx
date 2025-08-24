import React from 'react'
import logo from "../assets/LOGO.png";

const Footer = () => {
  return (
    <div>
      <div className="px-12 lg:flex lg:gap-x-40  bg-[#110726]">
        <div className=" py-14">
          <img className="h-12 lg:h-16 w-auto  py-2" src={logo} alt="" />
          <h1 className="text-white py-2 lg:py-4 text-xs lg:text-xs">
            @VORDT, 2025
            <br />
            All right reserved
          </h1>
        </div>
        <div className="flex flex-col justify-center gap-5 lg:flex-row lg:flex lg:gap-x-40">
          <div className="lg:flex flex flex-row gap-12 lg:gap-x-40">
            <div className="py-2 lg:py-14">
              <h1 className="text-white py-2 lg:py-4">SERVICES</h1>
              <p className="text-white text-sm lg:font-thin">
                External Network Penetration Testing
              </p>
              <p className="text-white text-sm lg:font-thin">
                Internal Network Penetration Testing
              </p>
              <p className="text-white text-sm lg:font-thin">
                Web Application Penetration Testing
              </p>
              <p className="text-white text-sm lg:font-thin">
                Social Engineering
              </p>
            </div>
            <div className="py-2 lg:py-14">
              <h1 className="text-white py-2 lg:py-4">RESOURCES</h1>
              <p className="text-white text-sm lg:font-thin">Blog</p>
              <p className="text-white text-sm lg:font-thin">Reports</p>
              <p className="text-white text-sm lg:font-thin">Webinars</p>
              <p className="text-white text-sm lg:font-thin">Tutorials</p>
            </div>
          </div>
          <div className="lg:flex flex flex-row gap-24 lg:gap-x-40">
            <div className="py-2 lg:py-14">
              <h1 className="text-white py-2 lg:py-4">ABOUT US</h1>
              <p className="text-white text-sm lg:font-thin">Who We Are</p>
              <p className="text-white text-sm lg:font-thin">Team</p>
              <p className="text-white text-sm lg:font-thin">Awards</p>
              <p className="text-white text-sm lg:font-thin">Contact Us</p>
            </div>
            <div className="py-2 lg:py-14">
              <h1 className="text-white py-4">CONTACTS</h1>
              <p className="text-white">
                +000 000 0000
                <br />
                info@voldt.com
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Footer