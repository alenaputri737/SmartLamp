"use client";

import { useEffect, useState } from "react";

import {
  Bell,
  Search,
  Moon,
  Sparkles,
  SunMedium,
  Focus,
  Volume2,
  VolumeX,
  Lightbulb,
  Mic,
  Hand,
} from "lucide-react";

export default function HomePage() {

  const [lightOn, setLightOn] = useState(true);
  const [notifOn, setNotifOn] = useState(true);
  const [brightness, setBrightness] = useState(80);

  // FIX: disamain biar cocok dengan tombol
  const [selectedMode, setSelectedMode] = useState("Night");

  const [voiceOn, setVoiceOn] = useState(false);
  const [mute, setMute] = useState(false);
  const [clapEffect, setClapEffect] = useState(false);

  const [bgClass, setBgClass] =
    useState("from-slate-900 via-slate-800 to-slate-700");

  const [textClass, setTextClass] =
    useState("text-white");

  useEffect(() => {

    if (selectedMode === "Morning") {

      setBgClass("from-yellow-100 via-orange-50 to-yellow-50");
      setTextClass("text-black");

    } else if (selectedMode === "Night") {

      setBgClass("from-slate-900 via-slate-800 to-slate-700");
      setTextClass("text-white");

    } else if (selectedMode === "Relax") {

      setBgClass("from-pink-100 via-purple-100 to-pink-50");
      setTextClass("text-black");

    } else if (selectedMode === "Focus") {

      setBgClass("from-cyan-100 via-white to-cyan-50");
      setTextClass("text-black");
    }

  }, [selectedMode]);

  return (
    <main className="min-h-screen bg-[#ececec] flex justify-center items-center p-8">

      <div
        className={`w-[320px] h-[690px] rounded-[45px] border-[8px] border-white overflow-hidden relative shadow-[0_20px_60px_rgba(0,0,0,0.15)] bg-gradient-to-b ${bgClass} transition-all duration-700`}
      >

        <div className="p-5">

          {/* HEADER */}
          <div className="flex justify-between items-center">

            <div className="flex items-center gap-3">

              <img
                src="https://i.pinimg.com/736x/60/95/6d/60956d9c0e13d8c8d6f8c99f8cb7f5f3.jpg"
                className="w-11 h-11 rounded-full object-cover"
              />

              <div>

                <h1 className={`font-semibold text-[18px] ${textClass}`}>
                  Hi, Alena
                </h1>

                <p className="text-gray-400 text-xs">
                  Clap Lamp System
                </p>

              </div>
            </div>

            <button
              onClick={() => setNotifOn(!notifOn)}
              className={`w-11 h-11 rounded-full flex items-center justify-center transition-all ${
                notifOn ? "bg-[#f55a17] text-white" : "bg-white"
              }`}
            >
              <Bell size={17} />
            </button>
          </div>

          {/* TITLE */}
          <div className="mt-7 flex justify-between items-start">

            <div>

              <h1 className={`text-[38px] leading-[40px] font-bold tracking-[-1px] ${textClass}`}>
                Smart Lamp
                <br />
              </h1>

              <p className="text-gray-400 text-sm mt-2">
                ESP32 Connected
              </p>

            </div>

            <button className="w-11 h-11 rounded-full bg-white flex items-center justify-center">
              <Search size={17} />
            </button>
          </div>

          {/* LAMP CARD */}
          <div className="bg-white/90 rounded-[32px] mt-6 p-5 shadow-xl">

            <div className="flex justify-between items-center">

              <div className="flex items-center gap-3">

                <div className="w-12 h-12 rounded-full bg-[#fff4ef] flex items-center justify-center text-[#f55a17]">
                  <Lightbulb size={22} />
                </div>

                <div>

                  <h1 className="font-semibold text-[18px]">
                    Clap Lamp
                  </h1>

                  <p className="text-gray-400 text-xs">
                    Living Room
                  </p>

                </div>
              </div>

              <button
                onClick={() => setLightOn(!lightOn)}
                className={`w-14 h-8 rounded-full flex items-center px-1 transition-all ${
                  lightOn ? "bg-[#f55a17]" : "bg-gray-300"
                }`}
              >
                <div
                  className={`w-6 h-6 rounded-full bg-white transition-all ${
                    lightOn ? "translate-x-6" : ""
                  }`}
                ></div>
              </button>
            </div>

            {/* LAMP */}
            <div className="flex justify-center mt-5 relative">

              {lightOn && (
                <div
                  className="absolute top-8 w-[150px] h-[150px] rounded-full bg-orange-300/30 blur-3xl"
                  style={{ opacity: brightness / 100 }}
                ></div>
              )}

              <img
                src="https://pngimg.com/d/lamp_PNG101598.png"
                className={`w-[125px] transition-all duration-500 ${
                  lightOn ? "" : "opacity-20 grayscale"
                }`}
                style={{ opacity: brightness / 100 }}
              />
            </div>

            {/* BRIGHTNESS */}
            <div className="mt-5">

              <div className="flex justify-between text-sm font-medium">

                <p>Brightness</p>
                <p className="text-[#f55a17]">{brightness}%</p>

              </div>

              <input
                type="range"
                min="0"
                max="100"
                value={brightness}
                onChange={(e) => setBrightness(Number(e.target.value))}
                className="w-full mt-2 accent-[#f55a17]"
              />
            </div>

            {/* MODES */}
            <div className="grid grid-cols-4 gap-2 mt-5">

              {[
                { name: "Morning", icon: <SunMedium size={15} /> },
                { name: "Night", icon: <Moon size={15} /> },
                { name: "Relax", icon: <Sparkles size={15} /> },
                { name: "Focus", icon: <Focus size={15} /> },
              ].map((item) => (

                <button
                  key={item.name}
                  onClick={() => setSelectedMode(item.name)}
                  className={`rounded-[18px] py-3 flex flex-col items-center justify-center gap-1 transition-all ${
                    selectedMode === item.name
                      ? "bg-[#f55a17] text-white"
                      : "bg-[#f5f5f5]"
                  }`}
                >
                  {item.icon}
                  <p className="text-[9px]">{item.name}</p>
                </button>

              ))}
            </div>
          </div>

          {/* CLAP CONTROL */}
          <div className="bg-white/90 rounded-[28px] mt-5 p-4 shadow-xl">

            <div className="flex justify-between items-center">

              <div>

                <h1 className="font-semibold text-[18px]">
                  Clap Detection
                </h1>

                <p className="text-gray-400 text-xs">
                  Tap hand icon
                </p>

              </div>

              <button
                onClick={() => {

                  setClapEffect(true);
                  setLightOn(!lightOn);

                  setTimeout(() => {
                    setClapEffect(false);
                  }, 700);

                }}
                className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                  clapEffect
                    ? "bg-[#f55a17] text-white scale-110"
                    : "bg-[#f5f5f5]"
                }`}
              >
                <Hand size={18} />
              </button>
            </div>

            <div className="flex gap-3 mt-4">

              <button
                onClick={() => setVoiceOn(!voiceOn)}
                className={`flex-1 h-12 rounded-full flex items-center justify-center gap-2 text-sm transition-all ${
                  voiceOn
                    ? "bg-[#f55a17] text-white"
                    : "bg-[#f5f5f5]"
                }`}
              >
                <Mic size={16} />
                Voice
              </button>

              <button
                onClick={() => setMute(!mute)}
                className={`flex-1 h-12 rounded-full flex items-center justify-center gap-2 text-sm transition-all ${
                  mute ? "bg-red-500 text-white" : "bg-[#f5f5f5]"
                }`}
              >
                {mute ? <VolumeX size={16} /> : <Volume2 size={16} />}
                Sound
              </button>
            </div>
          </div>
        </div>

        {/* NAV */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black w-[250px] h-[64px] rounded-full flex items-center justify-around px-4">

          <a href="/" className="text-white text-sm font-medium hover:text-[#f55a17]">
            Home
          </a>

          <a href="/devices" className="text-white text-sm font-medium hover:text-[#f55a17]">
            Devices
          </a>

          <a href="/settings" className="text-white text-sm font-medium hover:text-[#f55a17]">
            Settings
          </a>

        </div>
      </div>
    </main>
  );
}