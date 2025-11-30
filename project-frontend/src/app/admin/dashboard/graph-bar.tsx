"use client";

import React from "react";
import { BaseDashboardComponent } from "./composite-dashboard";
import { GraphData, DashboardComponentProps } from "./dashboard-type";

interface BarChartProps extends DashboardComponentProps {
  data: GraphData;
  height?: number;
  width?: number;
  orientation?: "vertical" | "horizontal";
}

export class BarChart extends BaseDashboardComponent {
  private data: GraphData;
  private height: number;
  private width: number;
  private orientation: "vertical" | "horizontal";

  constructor(props: BarChartProps) {
    super(props);
    this.data = props.data;
    this.height = props.height || 300;
    this.width = props.width || 0; // 0 means auto width
    this.orientation = props.orientation || "vertical";
  }

  private getMaxValue(): number {
    return Math.max(...this.data.values);
  }

  render(): React.ReactNode {
    const maxValue = this.getMaxValue();
    const defaultColors = [
      "#3B82F6",
      "#10B981",
      "#F59E0B",
      "#EF4444",
      "#8B5CF6",
      "#06B6D4",
    ];

    if (this.orientation === "horizontal") {
      const horizontalContainerStyle = {
        ...(this.height > 0 && { height: `${this.height}px` }),
        ...(this.width > 0 && { width: `${this.width}px` })
      };

      return (
        <div className={`bar-chart horizontal ${this.props.className || ""}`}>
          <div 
            className={`space-y-3 ${this.height > 0 ? 'overflow-y-auto' : ''} ${this.width > 0 ? 'overflow-x-auto' : ''}`}
            style={horizontalContainerStyle}
          >
            {this.data.labels.map((label, index) => {
              const value = this.data.values[index];
              const percentage = (value / maxValue) * 100;
              const color =
                this.data.colors?.[index] ||
                defaultColors[index % defaultColors.length];

              return (
                <div key={index} className="flex items-center space-x-3 min-w-max">
                  <div className="w-20 text-sm font-medium text-gray-700 truncate flex-shrink-0">
                    {label}
                  </div>
                  <div className="flex-1 bg-gray-200 rounded-full h-6 relative min-w-[200px]">
                    <div
                      className="h-6 rounded-full transition-all duration-500 flex items-center justify-end pr-2"
                      style={{
                        width: `${percentage}%`,
                        backgroundColor: color,
                      }}
                    >
                      <span className="text-xs font-medium text-white">
                        {value}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    const containerStyle = {
      height: `${this.height}px`,
      ...(this.width > 0 && { width: `${this.width}px` })
    };

    return (
      <div className={`bar-chart vertical ${this.props.className || ""}`}>
        <div
          className={`flex items-end justify-between space-x-1 ${this.width === 0 ? 'w-full' : ''} overflow-x-auto`}
          style={containerStyle}
        >
          {this.data.labels.map((label, index) => {
            const value = this.data.values[index];
            const percentage = (value / maxValue) * 100;
            const barHeight = (percentage / 100) * (this.height - 40);
            const color =
              this.data.colors?.[index] ||
              defaultColors[index % defaultColors.length];

            return (
              <div key={index} className={`flex flex-col items-center ${this.width === 0 ? 'flex-1' : 'min-w-[40px]'}`}>
                <div
                  className="flex flex-col items-center justify-end"
                  style={{ height: `${this.height - 40}px` }}
                >
                  <span className="text-xs font-medium text-gray-700 mb-1">
                    {value}
                  </span>
                  <div
                    className="w-full rounded-t transition-all duration-500 hover:opacity-80"
                    style={{
                      height: `${barHeight}px`,
                      backgroundColor: color,
                      minHeight: "4px",
                    }}
                  ></div>
                </div>
                <div className="text-xs text-gray-600 mt-2 text-center truncate w-full">
                  {label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }
}
