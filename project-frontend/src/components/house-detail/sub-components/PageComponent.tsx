import React from 'react';
import { CompositeComponentProps } from '../componentFactory';
import DynamicRenderer from '../DynamicRenderer';

/**
 * PageComponent - Main page container with styled background
 */
export default function PageComponent({ components, className }: CompositeComponentProps) {
  return (
    <div
      className={`min-h-screen w-full flex flex-col items-center 
        bg-gradient-to-b from-[#2a2a2a] to-[#1a1a1a] text-white 
        ${className || ''}`}
    >
      <div className="w-full flex flex-col gap-10">
        {components.map((child, index) => (
          <DynamicRenderer key={index} spec={child} />
        ))}
      </div>
    </div>
  );
}
