"use client";

import { useState } from "react";

import {
  Wifi,
  Mic,
  Hand,
  Zap,
} from "lucide-react";

export default function DevicesPage() {

  const [devices, setDevices] =
    useState([
      {
        name: "Clap Sensor",
        sub: "ESP32 Active",
        active: true,
        icon: Hand,
      },
      {
        name: "Voice Control",
        sub: "Microphone",
        active: false,
        icon: Mic,
      },
      {
        name: "WiFi Lamp",
        sub: "Connected",
        active: true,
        icon: Wifi,
      },
      {
        name: "Power Saving",
        sub: "Energy Mode",
        active: true,
        icon: Zap,
      },
    ]);

  return (
    <main className="min-h-screen bg-[#ececec] flex justify-center items-center p-8">

      <div className="w-[320px] h-[690px] bg-[#f8f8f8] rounded-[45px] border-[8px] border-white overflow-hidden relative shadow-[0_20px_60px_rgba(0,0,0,0.15)] p-5">

        {/* HEADER */}
        <div className="flex justify-between items-center">

          <h1 className="text-[30px] font-bold">
            Devices
          </h1>

          <div className="w-11 h-11 rounded-full bg-[#fff4ef] flex items-center justify-center text-[#f55a17]">
            <Wifi size={18} />
          </div>
        </div>

        {/* DEVICE GRID */}
        <div className="grid grid-cols-2 gap-3 mt-6">

          {devices.map((item, index) => {

            const Icon = item.icon;

            return (
              <div
                key={index}
                className={`rounded-[26px] p-4 transition-all ${
                  item.active
                    ? "bg-white shadow-md"
                    : "bg-[#f1f1f1]"
                }`}
              >

                <div className="flex justify-between items-center">

                  <div className="w-10 h-10 rounded-full bg-[#f5f5f5] flex items-center justify-center">
                    <Icon size={16} />
                  </div>

                  <button
                    onClick={() => {

                      const updated = [
                        ...devices,
                      ];

                      updated[
                        index
                      ].active =
                        !updated[
                          index
                        ].active;

                      setDevices(
                        updated
                      );

                    }}
                    className={`w-12 h-7 rounded-full flex items-center px-1 transition-all ${
                      item.active
                        ? "bg-[#f55a17]"
                        : "bg-gray-300"
                    }`}
                  >
                    <div
                      className={`w-5 h-5 rounded-full bg-white transition-all ${
                        item.active
                          ? "translate-x-5"
                          : ""
                      }`}
                    ></div>
                  </button>
                </div>

                <div className="mt-4">

                  <h1 className="font-semibold text-[15px] leading-5">
                    {item.name}
                  </h1>

                  <p className="text-gray-400 text-[11px] mt-1">
                    {item.sub}
                  </p>

                </div>

                <button
                  className={`mt-4 w-full py-2 rounded-full text-xs transition-all ${
                    item.active
                      ? "bg-[#f55a17] text-white"
                      : "bg-white"
                  }`}
                >
                  {item.active
                    ? "Connected"
                    : "Disconnected"}
                </button>
              </div>
            );
          })}
        </div>

        {/* ENERGY */}
        <div className="bg-white rounded-[28px] p-5 mt-5 shadow-md">

          <div className="flex justify-between items-center">

            <div>

              <p className="text-gray-400 text-sm">
                Energy Usage
              </p>

              <h1 className="text-[38px] font-bold mt-1">
                84%
              </h1>

            </div>

            <div className="w-14 h-14 rounded-full bg-[#fff4ef] flex items-center justify-center text-[#f55a17]">
              <Zap size={24} />
            </div>
          </div>

          <div className="w-full h-3 rounded-full bg-[#ededed] mt-5 overflow-hidden">

            <div className="w-[84%] h-full bg-[#f55a17]"></div>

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
            className="text-[#f55a17] text-sm font-medium transition-all"
          >
            Devices
          </a>

          <a
            href="/settings"
            className="text-white text-sm font-medium hover:text-[#f55a17] transition-all"
          >
            Settings
          </a>

        </div>
      </div>
    </main>
  );
}