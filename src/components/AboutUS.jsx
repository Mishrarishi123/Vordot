
import Header from "../components/Header";
import keyboard from "../assets/keyboard.png";
import businessman from "../assets/businessman.jpg";
import splunk from "../assets/splunk.png";
import SANS from "../assets/SANS.png";
import microsoft from "../assets/microsoft.png";
import CISA from "../assets/CISA.png";
import Footer from "../components/Footer";
import Contact from "./Contact";

const New = () => {
  return (
    <section className="bg-[#13042E]">
      <div>
        <div className="background-1 bg-center opacity-100  px-12 space-y-8 bg-cover py-5">
          <Header />
          <div className="py-24 sm:py-40 mx-auto ">
            <h1 className="sm:px-2 font-medium text-4xl lg:text-6xl text-white sm:text-center sm:text-4xl">
              We&apos;re Not Just Changing.
              <br />
              We&apos;re The New Standard.
            </h1>
            <h2 className="text-white py-10 text-center">
              Redefining cybersecurity by pushing the boundries of autonomous
              technology.
            </h2>
            <button className=" py-2 px-3 bg-gradient-to-r from-[#110146] to-[#770096] text-white overflow-hidden transform transition duration-300 hover:scale-105 shadow-lg shadow-black">
              Get help you need
            </button>
          </div>
        </div>
      </div>

      <div className="bg-[#13042E] opacity-100 px-12 flex flex-col-reverse sm:space-y-10 lg:flex-row lg:gap-x-96 bg-cover py-4">
        <div className="lg:py-52 py-10">
          <h1 className="sm:px-2 py-2 font-semibold text-4xl lg:text-6xl text-white sm:text-left">
            Who We Are
          </h1>
          <p className="text-white py-10 text-sm">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Explicabo
            cupiditate <br />
            recusandae minima provident reprehenderit quibusdam rerum culpa,
            pariatur
            <br />
            quod corrupti laborum necessitatibus dolorum, eveniet at possimus
            dignissimos ullam
            <br /> voluptatem sit.Lorem ipsum dolor sit amet consectetur
            adipisicing elit. Explicabo cupiditate <br />
            recusandae minima provident reprehenderit quibusdam rerum culpa,
            pariatur
          </p>
          <button className=" py-2 px-3 bg-gradient-to-r from-[#110146] to-[#770096] text-white overflow-hidden transform transition duration-300 hover:scale-105 shadow-lg shadow-black">
            Get help you need
          </button>
        </div>
        <div className="lg:py-44">
          <img
            className="lg:h-96 md:h-80 opacity-50 py-2 lg:justify-center"
            src={keyboard}
            alt=""
          />
        </div>
      </div>

      <div className="bg-[#13042E]">
        <h1 className="text-center text-white font-semibold text-4xl lg:text-6xl sm:py-12 z-10 ">
          Our Team
        </h1>
        <div className="lg:grid lg:grid-cols-4 md:grid md:grid-cols-2 md:gap-8 lg:px-64 lg:py-24 lg:gap-8 opacity-70 gird grid-cols-2 px-28 py-10">
          <div>
            <img className="lg:h-72 " src={businessman} alt="" />
            <h1 className="text-white py-1">Ric Smith</h1>
            <h2 className="text-white font-thin text-xs">CEO,CO-FOUNDER</h2>
          </div>
          <div>
            <img className="lg:h-72" src={businessman} alt="" />
            <h1 className="text-white py-1">Ric Smith</h1>
            <h2 className="text-white font-thin text-xs">CEO,CO-FOUNDER</h2>
          </div>
          <div>
            <img className="lg:h-72" src={businessman} alt="" />
            <h1 className="text-white py-1">Ric Smith</h1>
            <h2 className="text-white font-thin text-xs">CEO,CO-FOUNDER</h2>
          </div>
          <div>
            <img className="lg:h-72" src={businessman} alt="" />
            <h1 className="text-white py-1">Ric Smith</h1>
            <h2 className="text-white font-thin text-xs">CEO,CO-FOUNDER</h2>
          </div>
          <div>
            <img className="lg:h-72" src={businessman} alt="" />
            <h1 className="text-white py-1">Ric Smith</h1>
            <h2 className="text-white font-thin text-xs">CEO,CO-FOUNDER</h2>
          </div>
          <div>
            <img className="lg:h-72" src={businessman} alt="" />
            <h1 className="text-white py-1">Ric Smith</h1>
            <h2 className="text-white font-thin text-xs">CEO,CO-FOUNDER</h2>
          </div>
          <div>
            <img className="lg:h-72" src={businessman} alt="" />
            <h1 className="text-white py-1">Ric Smith</h1>
            <h2 className="text-white font-thin text-xs">CEO,CO-FOUNDER</h2>
          </div>
          <div>
            <img className="lg:h-72" src={businessman} alt="" />
            <h1 className="text-white py-1">Ric Smith</h1>
            <h2 className="text-white font-thin text-xs">CEO,CO-FOUNDER</h2>
          </div>
        </div>
      </div>

      <div className="bg-[#13042E]">
        <h1 className="text-center text-white font-semibold text-4xl lg:text-6xl py-10 lg:py-12">
          Our awards
        </h1>
        <div className="lg:px-44 lg:py-20 lg:flex lg:flex-row md:flex md:flex-row md:justify-between lg:gap-52 flex flex-col py-10 px-40 gap-5">
          <img className="lg:h-10 w-24" src={splunk} alt="" />
          <img className="lg:h-10 w-24" src={CISA} alt="" />
          <img className="lg:h-10 w-24" src={microsoft} alt="" />
          <img className="lg:h-10 w-24" src={SANS} alt="" />
        </div>
      </div>
      <Contact />
      <Footer />
    </section>
  );
};

export default New;
