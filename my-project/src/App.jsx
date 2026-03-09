import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [language, setLanguage] = useState("ar");

  const toggleLanguage = () => {
    setLanguage(language === "ar" ? "en" : "ar");
  };

  const today = new Date();
  const formattedDate = today.toLocaleDateString(
    language === "ar" ? "ar-EG" : "en-US",
    {
      year: "numeric",
      month: "long",
      day: "numeric",
    }
  );

  const [temp, setTemp] = useState(null);
  const [minTemp, setMinTemp] = useState(null);
  const [maxTemp, setMaxTemp] = useState(null);
  const [description, setDescription] = useState("");

  useEffect(() => {
    axios
      .get(
        "https://api.openweathermap.org/data/2.5/weather?lat=30.0444&lon=31.2357&appid=249ea387ce3175db5fe269c622b1aac4"
      )
      .then((response) => {
        const data = response.data;

        setTemp(Math.round(data.main.temp - 273.15));
        setMinTemp(Math.round(data.main.temp_min - 273.15));
        setMaxTemp(Math.round(data.main.temp_max - 273.15));
        setDescription(data.weather[0].description);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  return (
    <div className="min-h-screen bg-blue-700 flex items-center justify-center">
      <div className="flex flex-col items-center gap-6">

        <div
          dir={language === "ar" ? "rtl" : "ltr"}
          className="bg-blue-800 w-[700px] rounded-xl shadow-2xl p-8 text-white"
        >

          <div className="flex items-center gap-7 mb-4">
            <h1 className="text-4xl font-light">
              {language === "ar" ? "القاهرة" : "Cairo"}
            </h1>

            <p className="text-sm opacity-80">
              {formattedDate}
            </p>
          </div>

          <hr className="border-white/40 my-4" />

          <div className="flex justify-between items-center mt-10">

            <div className="flex flex-col items-start w-1/2">
              <span className="text-6xl font-light">
                {temp}°
              </span>

              <p className="mt-2 text-lg">
                {description}
              </p>

              <p className="mt-3 text-sm opacity-80">
                {language === "ar"
                  ? `الصغرى: ${minTemp}° | الكبرى: ${maxTemp}°`
                  : `Min: ${minTemp}° | Max: ${maxTemp}°`}
              </p>
            </div>

            <div className="w-1/2 flex justify-center">
              <div className="relative w-40 h-24 bg-white rounded-full">
                <div className="absolute w-20 h-20 bg-white rounded-full -top-8 left-6"></div>
                <div className="absolute w-24 h-24 bg-white rounded-full -top-10 right-6"></div>
              </div>
            </div>

          </div>
        </div>

        <button
          onClick={toggleLanguage}
          className="text-white hover:opacity-80 transition"
        >
          {language === "ar" ? "English" : "العربية"}
        </button>

      </div>
    </div>
  );
}

export default App;