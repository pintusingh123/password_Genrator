import React from "react";
import { useState, useEffect } from "react";

import "font-awesome/css/font-awesome.min.css";
function Useeffect() {
  let [Userdata, usersetdata] = useState([]);
  let [loading, setloading] = useState(false);


useEffect(()=>{
  fetchData();
}, [])

  let fetchData = () => {
    setloading(true);
    let url = "https://jsonplaceholder.typicode.com/users";
    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        usersetdata(data);
        setloading(false);
      })
      .catch((err) => {
        console.log(err);
         setloading(false);
      });
  };
  return (
    <>
      <div>
        <div
          style={{
            border: " 2px solid red",
            width: "70%",
            margin: " 10px auto",
          }}
        >
          <h1
            style={{
              textAlign: "center",
            }}
          >
            this is pintu Useeffect component{" "}
          </h1>

          <button
            onClick={fetchData}
            style={{
              border: "none",
              padding: "10px 20px",
              background: " blue",
              color: "white",
              margin: "7px 10px",
              borderRadius: "10px",
            }}
          >
            fetch data{" "}
          </button>

          {/* card */}
          <div
            style={{
              marginTop: "10px",
            }}
          >
           
            {
              loading && <div><h1  style={{
                fontSize:"30px ",
                color :" blue"
              }}  >Loading..
               <i className="fa fa-spinner fa-spin "  style={{
                fontSize:"40px ",
                color :" blue"
              }}  ></i>
              </h1></div>
            }
  {/* card detals */}
            {
              Userdata && Userdata.map((user, index) => {
              return (
                <div
                  key={index}
                  style={{
                    border: "2px solid blue",
                    padding: 15,
                    boxShadow: "0 0 10px #ddd",
                    background: "white",
                    borderRadius: "5px",
                  }}
                >
                  <h1>Engineer Profile</h1>

                  <p>
                    <strong>Name:</strong> {user.name}
                  </p>
                  <p>
                    <strong>Username:</strong> {user.username}
                  </p>
                  <p>
                    <strong>ID:</strong> {user.id}
                  </p>
                  <p>
                    <strong>Email:</strong> {user.email}
                  </p>
                  <p>
                    <strong>Phone:</strong> {user.phone}
                  </p>
                  <p>
                    <strong>Website:</strong> {user.website}
                  </p>
                  <p>
                    <strong>Address:</strong> {user.address.street}
                  </p>
                  <p>
                    <strong>Company:</strong> {user.company.name}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}

export default Useeffect;
