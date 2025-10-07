import axios from "axios";
import { useState, useEffect } from "react";

import "font-awesome/css/font-awesome.min.css"
let Useeffect2 = () => {
  let [photo, setPhotos] = useState([]);

  let [loading , setloading] = useState(false)
const [refetch , setrefetch] = useState(false);
const [ count , setcount] = useState(0);

  useEffect(() => {
    test();
  }, [refetch]);
  
  useEffect(() => {
    const  interval = setInterval(() => {
      setcount((initialvalue)=> initialvalue = initialvalue+1 );
    },1000 );
  return () =>{
    clearInterval(interval)
  }
  }, []);
  

  let test = async () => {
  
    try {
        setloading(true);
      let res = await axios.get("https://fakestoreapi.com/products");
      let data = (await res).data;
      console.log("product data is : ", data);
      setPhotos(data)
     
      
    } catch (err) {
      console.log( "ther error is :",err);
    }
    finally{
       setloading(false)
    }

    // try {
    //   let res = await fetch("https://fakestoreapi.com/products");
    //   let data = await res.json();
    //   console.log("success", data);
    //   setPhotos(data);
    // } catch (err) {
    //   console.log("error is ", err);
    // }
  };

  return (
    <>
    <div className="w-[100vw] h-[100vh]">
      <h1>Count : {count}</h1>
    </div>
      <div>
        <h1>This is Pintu</h1>
        <button
          className="btn border"
          onClick={test}
          style={{
            border: "1px solid black",
            padding: "10px 20px",
            margin: "10px 0",
            cursor: "pointer",
          }}
        >
          Fetch Data
        </button>
        <button onClick={()=>setrefetch(!refetch)} >again fetch</button>
        <h1>{refetch.toString()}</h1>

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
        <div
          style={{
            justifyContent: "center",
            alignItems: "center",
            marginTop: "20px",
            width: "100%",
            display: "flex",
            flexWrap: "wrap",
            gap: "20px",
          }}
        >
          {photo.map((product, index) => (
            <div
              key={index}
              style={{
                border: "1px solid gray",
                padding: "10px",
                width: "300px",
                borderRadius: "8px",
                boxShadow: "0 0 5px #ddd",
              }}
            >
              <img
                src={product.image}
                alt={product.title}
                style={{
                  height: "200px",
                  width: "200px",
                  objectFit: "contain",
                }}
              />
              <h3>{product.title}</h3>
              <p>
                <strong>Category:</strong> {product.category}
              </p>
              <p>
                <strong>Price:</strong> ${product.price}
              </p>
              <p>
                <strong>Rating:</strong> {product.rating.rate} ⭐
              </p>
              <p>
                <strong>Count:</strong> {product.rating.count}
              </p>
              <p>
                <strong>Description:</strong> {product.description.slice(0, 80)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Useeffect2;
