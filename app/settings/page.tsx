"use client";

import { useState } from "react";

import {
  Flame,
  Power,
  Hand,
  Timer,
} from "lucide-react";

export default function SettingsPage() {

  const [scheduleOn, setScheduleOn] =
    useState(true);

  const [lampPower, setLampPower] =
    useState(true);

  return (
    <main className="min-h-screen bg-[#ececec] flex justify-center items-center p-8">

      <div className="w-[320px] h-[690px] bg-[#f8f8f8] rounded-[45px] border-[8px] border-white overflow-hidden relative shadow-[0_20px_60px_rgba(0,0,0,0.15)] p-5">

        {/* HEADER */}
        <div className="flex justify-between items-center">

          <h1 className="text-[30px] font-bold">
            Lamp Setup
          </h1>

          <div className="w-11 h-11 rounded-full bg-[#fff4ef] flex items-center justify-center text-[#f55a17]">
            <Flame size={18} />
          </div>
        </div>

        {/* SETTINGS CARD */}
        <div className="bg-white rounded-[32px] mt-6 p-5 shadow-md">

          <div className="flex justify-between items-center">

            <div>

              <h1 className="font-semibold text-[22px]">
                Smart Settings
              </h1>

              <p className="text-gray-400 text-xs mt-1">
                Lamp Configuration
              </p>

            </div>

            <button
              onClick={() =>
                setLampPower(
                  !lampPower
                )
              }
              className={`w-14 h-8 rounded-full flex items-center px-1 transition-all ${
                lampPower
                  ? "bg-[#f55a17]"
                  : "bg-gray-300"
              }`}
            >
              <div
                className={`w-6 h-6 rounded-full bg-white transition-all ${
                  lampPower
                    ? "translate-x-6"
                    : ""
                }`}
              ></div>
            </button>
          </div>

          {/* LIST */}
          <div className="mt-6 flex flex-col gap-4">

            <div className="bg-[#f7f7f7] rounded-[22px] p-4 flex justify-between items-center">

              <div className="flex items-center gap-3">

                <div className="w-11 h-11 rounded-full bg-[#fff4ef] flex items-center justify-center text-[#f55a17]">
                  💡
                </div>

                <div>

                  <h1 className="font-semibold text-sm">
                    Auto Brightness
                  </h1>

                  <p className="text-gray-400 text-xs">
                    Smart Detection
                  </p>

                </div>
              </div>

              <Power
                size={18}
                className="text-[#f55a17]"
              />
            </div>

            <div className="bg-[#f7f7f7] rounded-[22px] p-4 flex justify-between items-center">

              <div className="flex items-center gap-3">

                <div className="w-11 h-11 rounded-full bg-[#fff4ef] flex items-center justify-center text-[#f55a17]">
                  👏
                </div>

                <div>

                  <h1 className="font-semibold text-sm">
                    Clap Detection
                  </h1>

                  <p className="text-gray-400 text-xs">
                    Sound Sensor
                  </p>

                </div>
              </div>

              <Hand
                size={18}
                className="text-[#f55a17]"
              />
            </div>

            <div className="bg-[#f7f7f7] rounded-[22px] p-4 flex justify-between items-center">

              <div className="flex items-center gap-3">

                <div className="w-11 h-11 rounded-full bg-[#fff4ef] flex items-center justify-center text-[#f55a17]">
                  ⏰
                </div>

                <div>

                  <h1 className="font-semibold text-sm">
                    Auto Timer
                  </h1>

                  <p className="text-gray-400 text-xs">
                    Schedule System
                  </p>

                </div>
              </div>

              <Timer
                size={18}
                className="text-[#f55a17]"
              />
            </div>
          </div>
        </div>

        {/* SCHEDULE */}
        <div className="bg-white rounded-[28px] mt-5 p-5 shadow-md">

          <div className="flex justify-between items-center">

            <div>

              <h1 className="font-semibold text-[22px]">
                Auto Schedule
              </h1>

              <p className="text-gray-400 text-xs mt-1">
                Automatic Timer
              </p>

            </div>

            <button
              onClick={() =>
                setScheduleOn(
                  !scheduleOn
                )
              }
              className={`w-14 h-8 rounded-full flex items-center px-1 transition-all ${
                scheduleOn
                  ? "bg-[#f55a17]"
                  : "bg-gray-300"
              }`}
            >
              <div
                className={`w-6 h-6 rounded-full bg-white transition-all ${
                  scheduleOn
                    ? "translate-x-6"
                    : ""
                }`}
              ></div>
            </button>
          </div>

          <div className="flex gap-3 mt-5">

            <div className="flex-1 bg-[#f5f5f5] rounded-[20px] p-4">

              <p className="text-gray-400 text-xs">
                Turn On
              </p>

              <h1 className="text-[24px] font-semibold mt-2">
                06:00
              </h1>

            </div>

            <div className="flex-1 bg-[#f5f5f5] rounded-[20px] p-4">

              <p className="text-gray-400 text-xs">
                Turn Off
              </p>

              <h1 className="text-[24px] font-semibold mt-2">
                23:00
              </h1>

            </div>
          </div>
        </div>

        {/* NAVBAR */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black w-[250px] h-[64px] rounded-full flex items-center justify-around px-4">

          <a
            href="/"
            className="text-white text-sm font-medium hover:text-[#f55a17] transition-all"
          >
            Home
          </a>

          <a
            href="/devices"
            className="text-white text-sm font-medium hover:text-[#f55a17] transition-all"
          >
            Devices
          </a>

          <a
            href="/settings"
            className="text-[#f55a17] text-sm font-medium transition-all"
          >
            Settings
          </a>

        </div>
      </div>
    </main>
  );
}