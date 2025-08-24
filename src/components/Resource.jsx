import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "./Footer";
import Last_news from "./Last_news";

const Resource = () => {
  const [data, setData] = useState([]); // to store the fetched data
  const [loading, setLoading] = useState(true); // to handle loading
  const [error, setError] = useState(null); // to handle any errors

  console.log(data,"sds")

  useEffect(() => {
    // Define the async function to fetch data
    const fetchData = async () => {
      try {
        const response = await fetch("https://dummyjson.com/products");
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        console.log(response, "response");
        const result = await response.json();
        setData(result.products); // Set the fetched data to state
        console.log(result.products, "result ");
      } catch (error) {
        setError(error.message); // Set the error message to state
      } finally {
        setLoading(false); // Set loading to false after request completes
      }
    };

    fetchData(); // Call the async function to fetch data
  }, []);

  
  return (
    <section>
      <div className=" background-4 opacity-100  px-12 space-y-8 bg-cover py-5">
        <Header />
        <div className="text-center py-32">
          <h1 className="text-4xl text-white lg:text-6xl">Resources Center</h1>
          <h2 className="text-white opacity-80 text-2xl py-10">Blog</h2>
        </div>
      </div>
      <div className="bg-[#090546]">
        <div className="lg:flex flex justify-center items-center lg:space-x-16 space-x-5 py-12">
          <button className="text-slate-200 font-light hover:text-blue-500 text-xl list-none overflow-hidden transform transition duration-150 hover:scale-105">Blogs</button>
          <button className="text-slate-200 font-light hover:text-blue-500 text-xl list-none overflow-hidden transform transition duration-150 hover:scale-105">Webinars</button>
          <button className="text-slate-200 font-light hover:text-blue-500 text-xl list-none overflow-hidden transform transition duration-150 hover:scale-105">Reports</button>
          <button className="text-slate-200 font-light hover:text-blue-500 text-xl list-none overflow-hidden transform transition duration-150 hover:scale-105">Tutorials</button>
        </div>
        <div className="flex flex-col lg:flex  lg:flex-row py-4 gap-8 ">
          <div className="grid lg:grid-cols-4  grid-flow-row px-8 gap-8 ">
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

          {/* <div className="grid lg:grid lg:grid-cols-4 grid-flow-row gap-8 ">
            <div className="col-span-2">
              <Last_news />
            </div>
            <div className="col-span-2">
              <Last_news />
            </div>
            <div className="col-span-2">
              <Last_news />
            </div>
            <div className="col-span-2">
              <Last_news />
            </div>
            <div className="col-span-2">
              <Last_news />
            </div>
            <div className="col-span-2">
              <Last_news />
            </div>
          </div> */}
          <div className="px-12">
            <div className=" lg:w-96 border-t-2 border-opacity-70 border-b-2 py-10 border-white flex flex-col">
              <h1 className="text-white text-2xl font-semibold py-4">
                Blog Catogeries
              </h1>
              <ul>
                <li className="text-white font-thin py-1">Education</li>
                <li className="text-white font-thin py-1">Technology</li>
                <li className="text-white font-thin py-1">News</li>
                <li className="text-white font-thin py-1">Updates</li>
              </ul>
            </div>
            <div className=" lg:w-96 border-t-2 border-b-2 border-opacity-70 py-10 border-white flex flex-col">
              <h1 className="text-white text-2xl font-semibold py-4">
                Recent Posts
              </h1>
              <p className="text-white font-thin py-1">
                {" "}
                6 Real-World Threats to Chromebooks and
                <br />
                ChromeOS
              </p>
              <p className="text-white font-thin py-1">
                Todays's cyber attackers move fast
              </p>
              <p className="text-white font-thin py-1">
                {" "}
                6 Real-World Threats to Chromebooks and
                <br />
                ChromeOS
              </p>
              <p className="text-white font-thin py-1">
                Todays's cyber attackers move fast
              </p>
            </div>
          </div>
        </div>
        <div className="space-x-1 flex gap-1 lg:flex lg:gap-4 py-12 justify-center">
          <button className="border-2 py-1 px-2 border-blue-500 text-white hover:bg-blue-500">
            Previous
          </button>
          <button className="border-2 py-1 lg:px-3 px-2 border-white hover:border-blue-500 text-white hover:bg-blue-500">
            1
          </button>
          <h1 className="text-white text-2xl">-</h1>
          <button className="border-2 py-1 lg:px-3 px-2 border-white hover:border-blue-500 text-white hover:bg-blue-500">
            3
          </button>
          <button className="border-2 py-1 lg:px-3 px-2 border-white hover:border-blue-500 text-white hover:bg-blue-500">
            4
          </button>
          <button className="border-2 py-1 lg:px-3 px-2 border-white hover:border-blue-500 text-white hover:bg-blue-500">
            5
          </button>
          <h1 className="text-white text-2xl">-</h1>
          <button className="border-2 py-1 px-2 border-white hover:border-blue-500 text-white hover:bg-blue-500">
            12
          </button>
          <button className="border-2 py-1 px-2 border-blue-500 text-white hover:bg-blue-500">
            Next
          </button>
        </div>

        {/* <div className="grid grid-cols-4 gap-3">
          {data.map((item, index) => (
            <div
              key={index}
              className="bg-[#1C103E] bg-blend-overlay news_bg bg-cover bg-center w-80"
              // style={{ backgroundImage: `url(${item.image})` }}
            >
              <div className="py-6">
                <h5 className="text-slate-400 px-8 py-4">{item.t}</h5>
                <h1 className="text-3xl text-white px-8">{item.title}</h1>
                <div className="text-slate-300 text-xs px-8 py-4">
                  {item.description}
                </div>
                <div className="text-slate-400 text-xs px-8 py-4">
                  Some additional info
                </div>
              </div>
            </div>
          ))}
        </div> */}
      </div>
      <Footer />
    </section>
  );
};

export default Resource;
