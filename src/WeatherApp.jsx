import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
import { useState } from "react";

export default function WeatherApp(){
    const [weatherInfo, setWeatherInfo] = useState(
        {
        city: "Delhi",
        feelsLike: 29.26,
        humidity: 23,
        temp: 31.05,
        tempMax: 31.05,
        tempMin: 31.05,
        weather: "clear sky",
    });

    let updateInfo = (newInfo)=>{
       setWeatherInfo(newInfo);
    }


    return(
        <div style={{textAlign:"center"}}>
            <h2>Weather App by Anurag</h2>
            <SearchBox updateInfo={updateInfo}/>
            <InfoBox info={weatherInfo}/>
        </div>
    )
}