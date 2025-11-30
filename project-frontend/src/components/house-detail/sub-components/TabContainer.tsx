"use client"
import React, { useState } from 'react';
import { LeafComponentProps } from '../componentFactory';

// Backend data structures
interface InformationContentData {
  title: string;
  text: string;
  emoji: string;
}

interface InformationTabData {
  tab: {
    contents: InformationContentData[];
  }[];
}

/**
 * TabContainer - Tabbed interface component
 * Handles backend information-tab structure exactly
 */
export default function TabContainer({ data, className }: LeafComponentProps) {
  const tabData = data as InformationTabData;
  const [activeTab, setActiveTab] = useState(0);

  // Tab labels in Thai
  const tabLabels = [
    'รายละเอียด',
    'จุดเด่น',
    'สิ่งอำนวยความสะดวก',
    'แผนที่'
  ];

  return (
    <div className={className}>
      {/* Tab Navigation - Scrollable on mobile */}
      <div className="mb-6 sm:mb-8 px-4 sm:px-0">
        <div className="flex sm:justify-center border-b border-gray-700 overflow-x-auto scrollbar-hide">
          <div className="flex min-w-max sm:min-w-0">
            {tabLabels.map((label, index) => (
              <button
                key={index}
                onClick={() => setActiveTab(index)}
                className={`
                  px-4 sm:px-6 py-3 text-sm sm:text-base font-medium transition-all whitespace-nowrap
                  ${activeTab === index 
                    ? 'text-yellow-400 border-b-2 border-yellow-400' 
                    : 'text-gray-400 hover:text-gray-300'
                  }
                `}
                role="tab"
                aria-selected={activeTab === index}
                aria-controls={`tabpanel-${index}`}
                id={`tab-${index}`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <div
        role="tabpanel"
        id={`tabpanel-${activeTab}`}
        aria-labelledby={`tab-${activeTab}`}
        className="px-4 sm:px-6"
      >
        {tabData.tab[activeTab] && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 max-w-4xl mx-auto">
            {tabData.tab[activeTab].contents.map((item, idx) => (
              <div
                key={idx}
                className="flex items-start space-x-3 sm:space-x-4 p-3 sm:p-4 bg-gray-800 rounded-lg hover:bg-gray-750 transition-colors"
              >
                {/* Emoji Icon */}
                <div className="flex-shrink-0">
                  <span className="text-2xl sm:text-3xl" role="img" aria-label={item.title}>
                    {item.emoji}
                  </span>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-xs sm:text-sm font-medium text-gray-400 mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base font-medium text-white break-words">
                    {item.text || '-'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Screen reader announcement */}
      <div className="sr-only" role="status" aria-live="polite">
        {`Showing ${tabLabels[activeTab]} tab`}
      </div>
    </div>
  );
}