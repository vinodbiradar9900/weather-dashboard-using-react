import React, { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { Search } from "lucide-react";

const WeatherDashboard = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const API_KEY = "46c82643c427ffc6e6884e134de4eb73"; // <-- Replace with your OpenWeatherMap API key

  const fetchWeather = async () => {
    if (!city) return;
    try {
      setError("");
      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${"46c82643c427ffc6e6884e134de4eb73"}&units=metric`
      );
      setWeather(res.data);
    } catch (err) {
      setError("City not found. Try again!");
      setWeather(null);
    }
  };

  // const getBackground = () => {
  //   if (!weather) return "from-blue-400 to-indigo-500";
  //   const main = weather.weather[0].main.toLowerCase();
  //   if (main.includes("cloud")) return "from-gray-400 to-gray-600";
  //   if (main.includes("rain")) return "from-blue-700 to-gray-800";
  //   if (main.includes("clear")) return "from-yellow-400 to-orange-500";
  //   if (main.includes("snow")) return "from-blue-100 to-blue-300";
  //   return "from-teal-400 to-blue-500";
  // };


/////////////////////////////////////
  const getBackground = () => {
  if (!weather) return "url('https://images.unsplash.com/photo-1501973801540-537f08ccae7b?auto=format&fit=crop&w=1600&q=80')";

  const main = weather.weather[0].main.toLowerCase();

  if (main.includes("cloud"))
    return "url('https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=1600&q=80')";
  if (main.includes("rain"))
    return "url('https://images.unsplash.com/photo-1501973801540-537f08ccae7b?auto=format&fit=crop&w=1600&q=80')";
  if (main.includes("clear"))
    return "url('https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=1600&q=80')";
  if (main.includes("snow"))
    return "url('https://images.unsplash.com/photo-1608889179114-b90234dd381d?auto=format&fit=crop&w=1600&q=80')";
  if (main.includes("mist"))
    return "url('https://images.unsplash.com/photo-1503264116251-35a269479413?auto=format&fit=crop&w=1600&q=80')";

  return "url('https://images.unsplash.com/photo-1498855926480-d98e83099315?auto=format&fit=crop&w=1600&q=80')";
};

////////////////////////////////////////////



  return (
    <div
  className="min-h-screen flex items-center justify-center bg-cover bg-center transition-all duration-700"
  style={{
    backgroundImage: getBackground(),
  }}
>



      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/20 backdrop-blur-lg rounded-2xl shadow-lg p-8 w-96 text-white text-center"
      >
        <h1 className="text-3xl font-bold mb-6">🌤️ Weather Dashboard</h1>

        <div className="flex mb-6">
          <input
            type="text"
            placeholder="Enter city name..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="flex-grow p-2 rounded-l-lg text-black focus:outline-none"
          />
          <button
            onClick={fetchWeather}
            className="bg-blue-600 hover:bg-blue-700 p-2 px-4 rounded-r-lg"
          >
            <Search size={20} />
          </button>
        </div>

        {error && <p className="text-red-200 mb-4">{error}</p>}

        {weather && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-3"
          >
            <h2 className="text-2xl font-semibold">{weather.name}</h2>
            <img
              alt="weather-icon"
              className="mx-auto"
              src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            />
            <p className="text-lg capitalize">{weather.weather[0].description}</p>
            <p className="text-4xl font-bold">{Math.round(weather.main.temp)}°C</p>
            <p className="text-md">Humidity: {weather.main.humidity}%</p>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default WeatherDashboard;
