import { useEffect, useState } from "react";
import "./App.css";
function App() {
  const [seconds, setSeconds] = useState(41);
  const [minutes, setMinutes] = useState(55);
  const [hours, setHours] = useState(23);
  const [days, setDays] = useState(8);
  const [totalSeconds, setTotalSeconds] = useState(
    days * 86400 + hours * 3600 + minutes * 60 + seconds
  );

  function UpdateCountdown() {
    setTotalSeconds((prevTotalSeconds) => {
      if (prevTotalSeconds < 0) return 0;

      const newTotal = prevTotalSeconds - 1;

      // derive days/hours/minutes/seconds from the new value
      setDays(Math.floor(newTotal / 86400));
      setHours(Math.floor((newTotal % 86400) / 3600));
      setMinutes(Math.floor((newTotal % 3600) / 60));
      setSeconds(newTotal % 60);

      return newTotal;
    });
    console.log(totalSeconds);
  }

  useEffect(() => {
    const timer = setInterval(() => {
      UpdateCountdown();
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <div
        className="w-full h-[650px] bg-cover bg-center bg-black bg-no-repeat"
        style={{ backgroundImage: "url('/assets/bg-stars.svg')" }}
      >
        {" "}
        <div className="flex flex-col items-center justify-around h-[600px]">
          <h1 className="text-white text-3xl font-sans font-bold tracking-widest pt-[15px] uppercase">
            We're launching soon
          </h1>

          {/* Numbers + Labels together */}
          <div className="flex justify-center md:flex-row flex-col  gap-8 mt-5">
            {/* Days */}
            <div className="flex flex-col items-center">
              <div className="w-35 h-35 bg-gray-500 text-red-700 flex justify-center items-center text-7xl font-bold">
                {days.toString().padStart(2, "0")}
              </div>
              <div className="text-white text-xl font-bold font-sans  uppercase mt-4 tracking-widest">
                Days
              </div>
            </div>

            {/* Hours */}
            <div className="flex flex-col items-center">
              <div className="w-35 h-35 bg-gray-500 text-red-700 flex justify-center items-center text-7xl font-bold">
                {hours.toString().padStart(2, "0")}
              </div>
              <div className="text-white text-xl font-bold font-sans  uppercase mt-4 tracking-widest">
                Hours
              </div>
            </div>

            {/* Minutes */}
            <div className="flex flex-col items-center">
              <div className="w-35 h-35 bg-gray-500 text-red-700 flex justify-center items-center text-7xl font-bold">
                {minutes.toString().padStart(2, "0")}
              </div>
              <div className="text-white text-xl font-bold font-sans  uppercase mt-4 tracking-widest">
                Minutes
              </div>
            </div>

            {/* Seconds */}
            <div className="flex flex-col items-center">
              <div className="w-35 h-35 bg-gray-500 text-red-700 flex justify-center items-center text-7xl font-bold">
                {seconds.toString().padStart(2, "0")}
              </div>
              <div className="text-white text-xl font-bold font-sans  uppercase mt-4 tracking-widest">
                Seconds
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        className="w-full h-[300px] bg-cover bg-center bg-black bg-no-repeat flex justify-center items-center gap-7 text-white text-4xl"
        style={{ backgroundImage: "url('/assets/pattern-hills.svg')" }}
      >
        <img
          src="/assets/icon-facebook.svg"
          class="invert brightness-0  w-8 h-8"
          alt="logo"
        />
        <img
          src="/assets/icon-pinterest.svg"
          class="invert brightness-0  w-8 h-8"
          alt="logo"
        />
        <img
          src="/assets/icon-instagram.svg"
          class="invert brightness-0  w-8 h-8"
          alt="logo"
        />
      </div>
    </>
  );
}

export default App;
