// import React from "react";
// import Places from "../components/Places";
// import Header from "../components/Header/";
// const Contact = () => {
//   return (
//     <section className="bg-[#13042E]">
//       <div className="background-3 bg-center opacity-100  lg:px-12 px-7 space-y-8 bg-cover py-5">
//         <Header />
//         <h1 className="text-center text-white font-semibold text-4xl lg:text-6xl sm:py-12"></h1>
//         <div className="bg-[#160A2D] lg:h-96 lg:w-auto px-12 lg:flex lg:flex-row lg:gap-32">
//           <div className="flex flex-col py-5">
//             <label className="text-white font-light text-sm py-4  opacity-60"></label>
//             <input
//               className="h-8 w-60 lg:w-96 text-white bg-[#160A2D] border-b-2 border-slate-500"
//               type="email"
//               name=""
//               id=""
//               placeholder=" Your email*"
//             />
//             <label className="text-white font-light text-sm py-4  opacity-60"></label>
//             <input
//               className="h-8 w-60 lg:w-96 text-white bg-[#160A2D] border-b-2 border-slate-500"
//               type="email"
//               name=""
//               id=""
//               placeholder="Name"
//             />

//             <label className="text-white font-light text-sm py-4  opacity-60"></label>
//             <input
//               className="h-8 w-60 lg:w-96 text-white bg-[#160A2D] border-b-2 border-slate-500"
//               type="email"
//               name=""
//               id=""
//               placeholder="Contact Number"
//             />

//             <label className="text-white font-light text-sm py-4  opacity-60"></label>
//             <input
//               className="h-8 w-60 lg:w-96 text-white bg-[#160A2D] border-b-2 border-slate-500"
//               type="email"
//               name=""
//               id=""
//               placeholder="Employees*"
//             />
//           </div>

//           <div className="flex flex-col lg:py-5">
//             <label className="text-white font-light text-sm py-4 opacity-60"></label>
//             <input
//               className="h-8 w-60 lg:w-96 text-white bg-[#160A2D] border-b-2 border-slate-500"
//               type="email"
//               name=""
//               id=""
//               placeholder="Services"
//             />

//             <label className="text-white font-light text-sm py-4 opacity-60"></label>
//             <input
//               className="h-8 w-60 lg:w-96 text-white bg-[#160A2D] border-b-2 border-slate-500"
//               type="email"
//               name=""
//               id=""
//               placeholder="Link to smart contract source code"
//             />

//             <label className="text-white font-light text-sm py-4 opacity-60"></label>
//             <input
//               className="h-8 w-60 lg:w-96 text-white bg-[#160A2D] border-b-2 border-slate-500"
//               type="email"
//               name=""
//               id=""
//               placeholder="How can we assist you?"
//             />
//           </div>

//           <div className="lg:py-72 py-6">
//             <button className=" py-2 px-3 bg-gradient-to-r from-[#110146] to-[#770096] text-white ">
//               Get help you need
//             </button>
//           </div>
//         </div>
//         <Places />
//       </div>
//     </section>
//   );
// };

// export default Contact;

import React, { useState } from "react";
import Places from "../components/Places";
import Header from "../components/Header/";

const Contact = () => {
  const [formData, setFormData] = useState({
    email: "",
    name: "",
    contactNumber: "",
    employees: "",
    services: "",
    smartContract: "",
    assistance: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // console.log(formData);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("https://reqres.in/api/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      console.log("Response Data:", data);
      alert("Form submitted successfully!");
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Failed to submit form");
    }
  };

  return (
    <section className="bg-[#13042E]">
      <div className="background-3 bg-center opacity-100 lg:px-12 px-7 space-y-8 bg-cover py-5">
        <Header />
        <h1 className="text-center text-white font-semibold text-4xl lg:text-6xl sm:py-12">
          Contact Us
        </h1>
        <form
          onSubmit={handleSubmit}
          className="bg-[#160A2D] lg:h-96 lg:w-auto px-12 lg:flex lg:flex-row lg:gap-32"
        >
          <div className="flex flex-col gap-8 py-5">
            <input
              className="h-8 w-60 lg:w-96 text-white bg-[#160A2D] border-b-2 border-slate-500"
              type="email"
              name="email"
              placeholder="Your email*"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <input
              className="h-8 w-60 lg:w-96 text-white bg-[#160A2D] border-b-2 border-slate-500"
              type="text"
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              className="h-8 w-60 lg:w-96 text-white bg-[#160A2D] border-b-2 border-slate-500"
              type="text"
              name="contactNumber"
              placeholder="Contact Number"
              value={formData.contactNumber}
              onChange={handleChange}
              required
            />
            <input
              className="h-8 w-60 lg:w-96 text-white bg-[#160A2D] border-b-2 border-slate-500"
              type="text"
              name="employees"
              placeholder="Employees*"
              value={formData.employees}
              onChange={handleChange}
              required
            />
          </div>
          <div className="flex flex-col gap-8 lg:py-5">
            <input
              className="h-8 w-60 lg:w-96 text-white bg-[#160A2D] border-b-2 border-slate-500"
              type="text"
              name="services"
              placeholder="Services"
              value={formData.services}
              onChange={handleChange}
            />
            <input
              className="h-8 w-60 lg:w-96 text-white bg-[#160A2D] border-b-2 border-slate-500"
              type="text"
              name="smartContract"
              placeholder="Link to smart contract source code"
              value={formData.smartContract}
              onChange={handleChange}
            />
            <input
              className="h-8 w-60 lg:w-96 text-white bg-[#160A2D] border-b-2 border-slate-500"
              type="text"
              name="assistance"
              placeholder="How can we assist you?"
              value={formData.assistance}
              onChange={handleChange}
            />
          </div>
          <div className="lg:py-60 py-6 flex flex-col gap-8">
            <button
              type="submit"
              className="py-2 px-3  text-white  border-2 border-[#612BD3]"
            >
              Submit
            </button>

            <button
              type="get help"
              className="py-2 px-3 bg-gradient-to-r from-[#110146] to-[#770096] text-white"
            >
              Get help you need
            </button>
          </div>
        </form>
        <Places />
      </div>
    </section>
  );
};

export default Contact;