import { useState } from "react";

function Weather() {
  const [city, setCity] = useState("");
  const [temp, setTemp] = useState(null);
  const [desc, setDesc] = useState("");

  const getWeather = async () => {
    const apiKey = "YOUR_API_KEY";


    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
      );

      const data = await res.json();

      if (data.main) {
        setTemp(data.main.temp);
        setDesc(data.weather[0].description);
      } else {
        alert("City not found ❌");
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <h1>Weather App 🌍</h1>

      {/* Input */}
      <input
        type="text"
        placeholder="Enter city"
        onChange={(e) => setCity(e.target.value)}
      />

      <button onClick={getWeather}>Get Weather</button>

      {/* Result */}
      {temp && (
        <div className="card">
          <h2>{city}</h2>
          <h3>{temp} °C</h3>
          <p>{desc}</p>
        </div>
      )}
    </div>
  );
}

export default Weather;

