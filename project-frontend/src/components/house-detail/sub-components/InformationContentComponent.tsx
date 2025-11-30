import React, { useState } from "react";
import { LeafComponentProps } from "../componentFactory";

interface InformationItem {
  emoji: string;
  title: string;
  text: string;
}

export default function InformationContentComponent({
  data,
  className,
}: LeafComponentProps) {
  // Expected `data` is an object like { "รายละเอียด": [...], "จุดเด่น": [...], ... }
  const infoSections = Object.keys(data) as (keyof typeof data)[];
  const [activeTab, setActiveTab] = useState(infoSections[0]);

  return (
    <div
      className={`w-full py-12 px-6 bg-gradient-to-b from-[#2a2927] to-[#1d1c1a] text-center ${className || ""}`}
    >
      {/* Section Title */}
      <h2 className="text-[#d6a53e] text-2xl font-bold mb-10">
        ข้อมูลโครงการ
      </h2>

      {/* Tabs */}
      <div className="flex justify-center gap-12 text-white text-lg font-semibold mb-10">
        {infoSections.map((tab) => (
          <button
            key={String(tab)}
            onClick={() => setActiveTab(tab)}
            className={`pb-1 transition-all duration-200 ${
              activeTab === tab
                ? "border-b-2 border-[#a31616] text-white"
                : "opacity-70 hover:opacity-100"
            }`}
          >
            {String(tab)}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-y-10 gap-x-6 mt-8 justify-items-center">
        {(data[activeTab] as InformationItem[]).map((item, index) => (
          <div key={index} className="text-center">
            <div className="text-yellow-400 text-xl mb-1">{item.emoji}</div>
            <div className="text-[#d6a53e] text-sm">{item.title}</div>
            <div className="text-white text-sm mt-1">{item.text}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
