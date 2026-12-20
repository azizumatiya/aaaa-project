"use client";

import React, { useState } from "react";
import Image from "next/image";
import Icon from "@/components/ui/AppIcon"; // your icon component

export default function ServiceBoxesNew() {
  const [open, setOpen] = useState<string | null>(null);

  const data = [
    {
      id: "home-appliance",
      title: "Home Appliances Technicians",
      icon: "HomeModernIcon",
      cover: "/images/banners/home-appliance.jpg",
      technicians: [
        "AC Technician",
        "Fridge Technician",
        "Washing Machine Repair",
        "Microwave Repair",
        "RO Water Purifier",
        "Geyser Repair",
        "Chimney Repair",
        "Dishwasher Repair",
      ],
    },

    {
      id: "electrical",
      title: "Electrical Technicians",
      icon: "BoltIcon",
      cover: "/images/banners/electrician.jpg",
      technicians: [
        "Residential Electrician",
        "Commercial Electrician",
        "Meter / Fuse Repair",
        "Switchboard Installation",
        "Inverter Service & Repair",
      ],
    },

    {
      id: "electronics-it",
      title: "Electronics & IT Technicians",
      icon: "ComputerDesktopIcon",
      cover: "/images/banners/it-services.jpg",
      technicians: [
        "Computer (Laptop/Desktop)",
        "CCTV Technician",
        "WiFi Router Setup",
        "Printer Service",
        "Biometric Technician",
      ],
    },

    {
      id: "mechanical",
      title: "Mechanical & Machine Technicians",
      icon: "WrenchScrewdriverIcon",
      cover: "/images/banners/mechanical.jpg",
      technicians: [
        "Motor Repair",
        "Pump Technician",
        "Generator Technician",
        "Industrial Machine Technician",
      ],
    },
  ];

  return (
    <div className="w-full max-w-6xl mx-auto space-y-10 py-10">

      {data.map((cat) => {
        const isOpen = open === cat.id;
        const preview = cat.technicians.slice(0, 4);
        const more = cat.technicians.slice(4);

        return (
          <div
            key={cat.id}
            className="rounded-2xl overflow-hidden shadow-lg bg-gradient-to-br from-white to-gray-50 border"
          >
            {/* HEADER BLOCK WITH IMAGE */}
            <div className="relative w-full h-48">
              <Image
                src={cat.cover}
                alt={cat.title}
                fill
                className="object-cover"
              />

              <div className="absolute inset-0 bg-black/40"></div>

              <div className="absolute bottom-4 left-4 text-white">
                <div className="flex items-center gap-3 mb-1">
                  <Icon
                    name={cat.icon}
                    size={30}
                    className="text-white drop-shadow-lg"
                  />
                  <h2 className="text-2xl font-bold drop-shadow">
                    {cat.title}
                  </h2>
                </div>
                <p className="text-sm text-gray-200">
                  {cat.technicians.length} Technicians Available
                </p>
              </div>

              <button
                onClick={() => setOpen(isOpen ? null : cat.id)}
                className="absolute right-4 bottom-4 bg-white text-gray-800 font-semibold px-4 py-1 rounded-full shadow hover:bg-gray-100"
              >
                {isOpen ? "Hide" : "View All →"}
              </button>
            </div>

            {/* PREVIEW TAGS */}
            <div className="p-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-2">
              {preview.map((item, i) => (
                <span
                  key={i}
                  className="inline-block bg-teal-50 text-teal-700 px-3 py-2 rounded-lg text-sm shadow-sm border border-teal-100"
                >
                  ✔ {item}
                </span>
              ))}
            </div>

            {/* MORE TAGS WHEN OPEN */}
            {isOpen && more.length > 0 && (
              <div className="px-6 pb-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-2">
                {more.map((item, i) => (
                  <span
                    key={i}
                    className="inline-block bg-gray-100 text-gray-700 px-3 py-2 rounded-lg text-sm border"
                  >
                    ✔ {item}
                  </span>
                ))}
              </div>
            )}
          </div>
        );
      })}

    </div>
  );
}
