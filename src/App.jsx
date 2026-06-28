import { useState,useEffect } from 'react'
import './App.css'

function App() {
  const [city, setCity] = useState("");
  const[weather, setWeather]=useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const API_KEY="567599cef793ded2dbe5b73e625f8ec2";
  const getWeather=async()=>
{
  if(!city)return;
  try{
    setLoading(true);
    setError("");
  
  const response=await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
  );
  const data=await response.json();
  if (data.cod !== 200) {
      setError("City not found");
      setWeather(null);
      return;
    }
  setWeather(data);
  }catch(err){
    setError("something went wrong");

  }finally{
    setLoading(false);
  }
};
const fetchDefaultWeather = async () => {

  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=Lahore&appid=${API_KEY}&units=metric`
  );

  const data = await response.json();

  setWeather(data);
};
useEffect(() => {
  fetchDefaultWeather();
}, []);
const getBackground = () => {
  if (!weather) return "default";

  const condition = weather.weather[0].main;

  switch (condition) {
    case "Clear":
      return "sunny";

    case "Clouds":
      return "cloudy";

    case "Rain":
      return "rainy";

    case "Snow":
      return "snowy";

    default:
      return "default";
  }
};




  return (
    <div className={`container ${getBackground()}`}>
    
      <h1>Weather App</h1>
     
        <div className="search-box">
          <input
          type="text"
          placeholder="Enter city..."
          value={city}         
          onChange={(e)=>setCity(e.target.value)}
          onKeyDown={(e)=>{
            if(e.key==="Enter"){
              getWeather();
            }
          }}
          />
          <button onClick={getWeather}>Search</button>
      </div>
      {loading &&<p>Loading...</p>}
      {error &&<p className="error">{error}</p>}
     {weather && (
  <div className="weather-card">
    <h2>{weather.name}</h2>

  <p className="date">
  {new Date().toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  })}
</p>
    <img
      src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
      alt="weather-icon"
    />

    <h1>{Math.round(weather.main.temp)}°C</h1>

    <p>{weather.weather[0].description}</p>

    <div className="details">

      <div>
        <h4>Feels Like</h4>
        <p>{Math.round(weather.main.feels_like)}°C</p>
      </div>

      <div>
        <h4>Humidity</h4>
        <p>{weather.main.humidity}%</p>
      </div>

      <div>
        <h4>Wind</h4>
        <p>{weather.wind.speed} m/s</p>
      </div>

      <div>
        <h4>Min / Max</h4>
        <p>
          {Math.round(weather.main.temp_min)}°
          /
          {Math.round(weather.main.temp_max)}°
        </p>
      </div>

    </div>
  </div>
)}
    </div>
  );
}




export default App;
        
       