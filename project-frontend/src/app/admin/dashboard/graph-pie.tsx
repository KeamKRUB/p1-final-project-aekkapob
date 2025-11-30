"use client";

import React from "react";
import { BaseDashboardComponent } from "./composite-dashboard";
import { GraphData, DashboardComponentProps } from "./dashboard-type";

interface PieChartProps extends DashboardComponentProps {
  data: GraphData;
  size?: number;
}

export class PieChart extends BaseDashboardComponent {
  private data: GraphData;
  private size: number;

  constructor(props: PieChartProps) {
    super(props);
    this.data = props.data;
    this.size = props.size || 200;
  }

  private calculateAngles(): { angle: number; offset: number }[] {
    const total = this.data.values.reduce((sum, value) => sum + value, 0);
    let currentOffset = 0;

    return this.data.values.map((value) => {
      const angle = (value / total) * 360;
      const result = { angle, offset: currentOffset };
      currentOffset += angle;
      return result;
    });
  }

  private createPath(
    centerX: number,
    centerY: number,
    radius: number,
    startAngle: number,
    endAngle: number
  ): string {
    const start = {
      x: centerX + radius * Math.cos(((startAngle - 90) * Math.PI) / 180),
      y: centerY + radius * Math.sin(((startAngle - 90) * Math.PI) / 180),
    };

    const end = {
      x: centerX + radius * Math.cos(((endAngle - 90) * Math.PI) / 180),
      y: centerY + radius * Math.sin(((endAngle - 90) * Math.PI) / 180),
    };

    const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";

    return [
      "M",
      centerX,
      centerY,
      "L",
      start.x,
      start.y,
      "A",
      radius,
      radius,
      0,
      largeArcFlag,
      1,
      end.x,
      end.y,
      "Z",
    ].join(" ");
  }

  render(): React.ReactNode {
    const centerX = this.size / 2;
    const centerY = this.size / 2;
    const radius = this.size / 2 - 10;
    const angles = this.calculateAngles();

    const defaultColors = [
      "#3B82F6",
      "#10B981",
      "#F59E0B",
      "#EF4444",
      "#8B5CF6",
      "#06B6D4",
    ];

    return (
      <div className={`pie-chart ${this.props.className || ""}`}>
        <svg width={this.size} height={this.size} className="mx-auto">
          {angles.map((angleData, index) => {
            const color =
              this.data.colors?.[index] ||
              defaultColors[index % defaultColors.length];
            const path = this.createPath(
              centerX,
              centerY,
              radius,
              angleData.offset,
              angleData.offset + angleData.angle
            );

            return (
              <path
                key={index}
                d={path}
                fill={color}
                stroke="white"
                strokeWidth="2"
                className="hover:opacity-80 transition-opacity"
              />
            );
          })}
        </svg>

        <div className="legend mt-4 space-y-2">
          {this.data.labels.map((label, index) => {
            const color =
              this.data.colors?.[index] ||
              defaultColors[index % defaultColors.length];
            const value = this.data.values[index];
            const total = this.data.values.reduce((sum, v) => sum + v, 0);
            const percentage = ((value / total) * 100).toFixed(1);

            return (
              <div
                key={index}
                className="flex items-center justify-between text-sm"
              >
                <div className="flex items-center">
                  <div
                    className="w-3 h-3 rounded mr-2"
                    style={{ backgroundColor: color }}
                  ></div>
                  <span>{label}</span>
                </div>
                <span className="font-medium">{percentage}%</span>
              </div>
            );
          })}
        </div>
      </div>
    );
  }
}
