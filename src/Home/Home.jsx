

import "./Home.css";

import Header from "../components/Header/";
import Card from "../components/card";
import Last_news from "../components/Last_news";
import Footer from "../components/Footer";
import cyber from "../assets/cyber.png";
import playbtn from "../assets/playbtn.png";

import Counter from "../components/Counter";



const Home = () => {

  
  // const days = ["monday", "tuesday", "wednesday"];

  // const [seconds, setSeconds] = useState(0);

  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     setSeconds((prev) => prev + 1);
  //   }, 1000);

  //   return () => {
  //     clearInterval(interval); // Cleanup when component unmounts
  //     console.log("cleanup")
  //   };
  // }, []);

  return (
    <section className="font-poppins .sec-1">

      <div className="px-12 bg-blue-950 lg:flex lg:space-x-20 lg:items-center lg:justify-between z-10 relative">
        <div className=" py-4 flex gap-3 lg:items-start justify-between">
          <h1 className="text-white text-xs lg:text-xl">
            Important announcement for users
          </h1>
          <button className="text-purple-600 text-xs lg:text-xl hover:text-blue-500 overflow-hidden transform transition duration-150 hover:scale-105">
            Learn more
          </button>
        </div>
        <div className="lg:flex md:flex-row gap-4 hidden sm:flex-col">
          <button className="text-slate-200 hover:text-blue-700 text-sm overflow-hidden transform transition duration-150 hover:scale-105">
            Login
          </button>
          <button className="text-slate-200 font-semibold text-base hover:text-blue-700 overflow-hidden transform transition duration-150 hover:scale-105">
            English
          </button>
        </div>
      </div>

      <div className=" background bg-[#16092D] bg-blend-overlay bg-opacity-80 bg-center opacity-100  px-12 space-y-8 bg-cover py-5">
        <div className=" relative">
          <Header />
          <div className="py-24 sm:py-36 mx-auto ">
            <h1  
            className="sm:px-2 font-medium text-4xl lg:text-7xl text-white sm:text-left sm:text-4xl">
              The Age of More
              <br />
              Complexity is Over
            </h1>
            <p className="text-white font-thin  py-10">
              Let us text your computer system, network or web application to
              find any
              <br />
              security vulnerabilities which an attacker could exploit
            </p>
            <button className=" py-2 px-3 bg-gradient-to-r from-[#110146] to-[#770096] text-white overflow-hidden transform transition duration-300 hover:scale-105 shadow-lg shadow-black">
              Get help you need
            </button>
          </div>
        </div>
      </div>
      <div>
        <Counter />
      </div>
      <div className="bg-gradient-to-b from-[#090229] to-[#16092D]  opacity-100 px-12 flex flex-col-reverse  
            sm:space-y-10 lg:flex-row lg:gap-x-96 bg-cover py-4">
        <div className=" py-2  ">
          <h1 className="sm:px-2 py-3 font-semibold text-4xl lg:text-6xl text-white sm:text-left ">
            The Future Of
            <br />
            Cybersecurity
          </h1>
          <p className="text-white py-10">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quis
            consectetur
            <br />
            facilis sapiente quibusdam minus rem exercitationem necessitatibus
            deserunt
            <br />
            id iure. Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Tenetur saepe
            <br />
            doloremque corrupti natus esse, laborum nesciunt voluptas numquam
            repudiandae illo.
          </p>
          <button className=" py-2 px-3 bg-gradient-to-r from-[#110146] to-[#770096] text-white overflow-hidden transform transition duration-300 hover:scale-105 shadow-lg shadow-black">
            Get help you need
          </button>
        </div>
        <img
          className="h-80 md:h-80 md:w-80 lg:justify-center md:align-middle-cente "
          src={cyber}
          alt=""
        />
      </div>

      <div className="py-36 bg-[#16092D]">
        <h1 className="px-2 text-center font-bold lg:text-6xl text-white lg:text-center text-4xl">
          Cybersecurity Services
        </h1>
        <div className="grid grid-cols-6 sm:grid-flow-row px-16 py-24 gap-8 ">
          <div className="col-span-6 md:col-span-3 shadow-lg shadow-black overflow-hidden transform transition duration-300 hover:scale-105">
            <Card />
          </div>
          <div className="col-span-6 md:col-span-3 shadow-lg shadow-black overflow-hidden transform transition duration-300 hover:scale-105">
            <Card />
          </div>
          <div className="col-span-6 md:col-span-2 shadow-lg shadow-black overflow-hidden transform transition duration-300 hover:scale-105">
            <Card />
          </div>
          <div className="col-span-6 md:col-span-2 shadow-lg shadow-black overflow-hidden transform transition duration-300 hover:scale-105">
            <Card />
          </div>
          <div className="col-span-6 md:col-span-2 shadow-lg shadow-black overflow-hidden transform transition duration-300 hover:scale-105">
            <Card />
          </div>
        </div>
      </div>

      {/* <div className="py-36 bg-[#8043eb]">
      //   <Dyes days={days} />
      // </div> */}

      <div className="background-2 bg-center opacity-100  px-12 space-y-8 bg-cover py-16 flex flex-col-reverse lg:flex lg:flex-row lg:gap-x-96">
        <div className="py-6 lg-py-52">
          <div>
            <h1 className="sm:px-2 py-3 font-semibold text-4xl lg:text-6xl text-white sm:text-left">
              Has Changed the Way
              <br />
              We Do Cybersecurity
            </h1>
            <p className="py-12 text-white">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quis
              consectetur
              <br />
              facilis sapiente quibusdam minus rem exercitationem necessitatibus
              deserunt
              <br />
              id iure. Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Tenetur saepe
              <br />
              doloremque corrupti natus esse, laborum nesciunt voluptas numquam
              repudiandae illo.
            </p>
          </div>
          <div>
            <button className=" py-2 px-3 bg-gradient-to-r from-[#110146] to-[#770096] text-white overflow-hidden transform transition duration-300 hover:scale-105 shadow-lg shadow-black">
              Get help you need
            </button>
          </div>
        </div>
        <div>
          <button className="py-4 px-8 border-white rounded-full border-4">
            <img
              className="h-24 w-auto py-2 lg:justify-center"
              src={playbtn}
              alt=""
            />
          </button>
        </div>
      </div>

      <div className="py-36 bg-[#16092D]">
        <h1 className="text-center font-bold text-4xl lg:text-6xl text-white">
          Last news
        </h1>
        <div className="grid lg:grid-cols-6  grid-flow-row px-12 py-24 gap-8">
          {/* <div className="col-span-2"> */}
          <Last_news />
          {/* </div> */}
          {/* <div className="col-span-2">
            <Last_news />
          </div>
          <div className="col-span-2">
            <Last_news />
          </div> */}
        </div>

        <div className="flex justify-center">
          <button className="border-2 py-2 px-10 border-[#612BD3] hover:border-white text-white overflow-hidden transform transition duration-300 hover:scale-105">
            Read All
          </button>
        </div>
      </div>
      <Footer />
    </section>
  );
};

export default Home;
