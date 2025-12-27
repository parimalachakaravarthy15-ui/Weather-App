import React, { useState } from "react"
import 'bootstrap/dist/css/bootstrap.min.css';
export default function WeatherApp()
{
    const[city,setcity]=useState("");
    return(
        <div>
            <h1 class="text-primary text-center fw-bold ">Weather App</h1>
            <input type="text" placeholder="Enter the city name" onChange={(e)=>setcity(e.target.value)} value={city} />
            <button className="btn btn-success m-5">search</button>
        </div>
    )
}