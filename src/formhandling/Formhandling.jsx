import React, { useState } from "react";

function Formhandling() {
  const model = {
    firstname: "",
    lasttname: "",
    email: "",
    password: "",
    username: "",
    mobile: "",
  };
  const [form, setform] = useState(model);

  let getformvalue = (e)=>{

    let input = e.target;
     let value =  input.value
     let key = input.name;
     console.log(key);
     setform({
      ...form,
      [key]:value,
     })
  }
  // sumbit 
  let singUp = (e) =>{
    e.preventDefault()
   alert("ere")

  }
  return (
    <>
      <div className="bg-gray-900 h-screen flex justify-center items-center ">
    
        <div className="bg-gray-200 px-9 py-5 w-[400px] shadow-lg rounded-lg ">
          <h1 className=" text-center text-2xl mb-2 font-semibold  text-blue-700   ">
            Sing Up Form
          </h1>
          <form onSubmit={singUp}  className="flex flex-col gap-4">
            <div className="flex flex-col gap-1 ">
              <label className="font-semibold text-xl ">FirstName</label>
              <input
                name="firstname"
                type="text"
                placeholder="Enter your name here"
                className="border p-1  "
                onChange={getformvalue}
              />
              {/* <small className="text-red-800 text-md hover:underline " >this field  is required</small> */}
            </div>

            <div className="flex flex-col gap-2 ">
              <label className="font-semibold text-xl ">LastName</label>
              <input
                name="lasttname"
                type="text"
                placeholder="Enter your name here"
                className="border p-1  "
                 onChange={getformvalue}
              />
              {/* <small className="text-red-800 text-md hover:underline " >this field  is required</small> */}
            </div>

            <div className="flex flex-col gap-2 ">
              <label className="font-semibold text-xl ">Email</label>
              <input
                name="email"
                type="email"
                placeholder="Enter your email here"
                className="border p-1  "
                 onChange={getformvalue}
              />
              {/* <small className="text-red-800 text-md hover:underline " >this field  is required</small> */}
            </div>
            <div className="flex flex-col gap-2 ">
              <label className="font-semibold text-xl ">Password</label>
              <input
                name="password"
                type="password"
                placeholder="**********"
                className="border p-1  "
                 onChange={getformvalue}
              />
              {/* <small className="text-red-800 text-md hover:underline " >this field  is required</small> */}
            </div>
            <div className="flex flex-col gap-2 ">
              <label className="font-semibold text-xl ">Username</label>
              <input
                name="username"
                type="text"
                placeholder="Enter your @username here"
                className="border p-1  "
                 onChange={getformvalue}
              />
              {/* <small className="text-red-800 text-md hover:underline " >this field  is required</small> */}
            </div>

            <div className="flex flex-col gap-2 ">
              <label className="font-semibold text-xl ">mobile</label>
              <input
                name="mobile"
                type="number"
                placeholder="1234567890"
                className="border p-1  "
                 onChange={getformvalue}
              />
              {/* <small className="text-red-800 text-md hover:underline " >this field  is required</small> */}
            </div>
            <button className="border-0 font-semibold bg-indigo-700 text-white rounded-lg py-2 ">
              submit
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

export default Formhandling;
